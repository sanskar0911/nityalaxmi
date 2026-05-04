const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const PDFDocument = require('pdfkit');
const { createObjectCsvWriter } = require('csv-writer');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = path.join(__dirname, 'db.json');

function readDb() {
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}
function writeDb(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '5mb' }));

/* ----- ACCOUNT ----- */
// Create/overwrite account
app.post('/account', (req, res) => {
  const { email, balance = 0, minBalance = 0 } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });
  const db = readDb();
  db.account = { email, balance: Number(balance), minBalance: Number(minBalance), createdAt: new Date().toISOString() };
  writeDb(db);
  res.json(db.account);
});
app.get('/account', (req, res) => {
  const db = readDb();
  res.json(db.account);
});
app.post('/account/topup', (req, res) => {
  const { amount } = req.body;
  const db = readDb();
  if (!db.account.email) return res.status(400).json({ error: 'Account not initialized' });
  db.account.balance = Number(db.account.balance) + Number(amount);
  // Record transaction
  const tx = { id: uuidv4(), type: 'topup', amount: Number(amount), date: new Date().toISOString(), note: 'Top-up' };
  db.transactions.unshift(tx);
  writeDb(db);
  res.json({ account: db.account, tx });
});

/* ----- TRANSACTIONS ----- */
app.post('/transactions', (req, res) => {
  const { type, amount, category = 'general', note = '', metadata = {} } = req.body;
  const db = readDb();
  if (!db.account.email) return res.status(400).json({ error: 'Account not initialized' });
  const amt = Number(amount);
  if (type === 'expense') {
    db.account.balance -= amt;
    if (db.account.balance < db.account.minBalance) {
      // Rollback and error
      db.account.balance += amt;
      return res.status(400).json({ error: 'Insufficient funds (would fall below reserved minBalance)' });
    }
  } else if (type === 'income') {
    db.account.balance += amt;
  }
  const tx = { id: uuidv4(), type, amount: amt, category, note, metadata, date: new Date().toISOString() };
  db.transactions.unshift(tx);

  // budget reduction if matches budget
  db.budgets = db.budgets.map(b => {
    if (b.name === category) {
      b.spent = (b.spent || 0) + (type === 'expense' ? amt : 0);
    }
    return b;
  });

  writeDb(db);
  res.json({ tx, account: db.account });
});

app.get('/transactions', (req, res) => {
  const db = readDb();
  res.json(db.transactions);
});

/* ----- INVESTMENTS ----- */
app.get('/investments', (req, res) => {
  const db = readDb();
  res.json(db.investments.stocks);
});
app.get('/portfolio', (req, res) => {
  const db = readDb();
  res.json(db.investments.portfolio);
});
app.post('/invest', (req, res) => {
  const { symbol, amount } = req.body;
  const db = readDb();
  if (!db.account.email) return res.status(400).json({ error: 'Account not initialized' });
  const stock = db.investments.stocks.find(s => s.symbol === symbol);
  if (!stock) return res.status(404).json({ error: 'Symbol not found' });
  const amt = Number(amount);
  const potentialBalance = db.account.balance - amt;
  if (potentialBalance < db.account.minBalance) return res.status(400).json({ error: 'Cannot invest: would fall below reserved minBalance' });
  // calculate units
  const units = amt / stock.price;
  const inv = { id: uuidv4(), symbol, name: stock.name, units, avgPrice: stock.price, invested: amt, date: new Date().toISOString() };
  db.investments.portfolio.push(inv);
  db.account.balance -= amt;
  db.transactions.unshift({ id: uuidv4(), type: 'invest', amount: amt, category: 'investment', note: `Buy ${symbol}`, date: new Date().toISOString(), metadata: { symbol, units } });
  writeDb(db);
  res.json({ inv, account: db.account });
});
app.post('/sip', (req, res) => {
  const { symbol, amount, freq = 'monthly' } = req.body;
  const db = readDb();
  const sip = { id: uuidv4(), symbol, amount: Number(amount), freq, createdAt: new Date().toISOString() };
  db.sips.push(sip);
  writeDb(db);
  res.json(sip);
});

/* ----- BUDGETS ----- */
app.get('/budgets', (req, res) => {
  const db = readDb();
  res.json(db.budgets);
});
app.post('/budgets', (req, res) => {
  const { name, limit } = req.body;
  const db = readDb();
  const b = { id: uuidv4(), name, limit: Number(limit), spent: 0, createdAt: new Date().toISOString() };
  db.budgets.push(b);
  writeDb(db);
  res.json(b);
});

/* ----- GOALS ----- */
app.get('/goals', (req, res) => {
  const db = readDb();
  res.json(db.goals);
});
app.post('/goals', (req, res) => {
  const { name, target, saved = 0 } = req.body;
  const db = readDb();
  const g = { id: uuidv4(), name, target: Number(target), saved: Number(saved), createdAt: new Date().toISOString() };
  db.goals.push(g);
  writeDb(db);
  res.json(g);
});

/* ----- OCR ----- */
// Simple parse: returns amounts found like ₹, Rs., numeric
app.post('/ocr/parse', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text required' });
  const amounts = [];
  const montokens = text.match(/(?:₹|Rs\.?)?\s?([0-9\.,]+)/g);
  if (montokens) {
    montokens.forEach(tok => {
      const cleaned = tok.replace(/₹|Rs\.?|INR|\s|,/g, '');
      const num = parseFloat(cleaned);
      if (!isNaN(num)) amounts.push(num);
    });
  }
  const db = readDb();
  db.ocr_logs.unshift({ id: uuidv4(), text, amounts, date: new Date().toISOString() });
  writeDb(db);
  res.json({ amounts, text });
});

/* ----- ANALYTICS ----- */
app.get('/analytics/summary', (req, res) => {
  const db = readDb();
  const last30 = db.transactions.filter(t => {
    return (new Date(t.date)) >= (new Date(Date.now() - 30 * 24 * 3600 * 1000));
  });
  // category totals
  const totals = {};
  last30.forEach(t => {
    totals[t.category] = (totals[t.category] || 0) + (t.type === 'expense' ? t.amount : -t.amount);
  });
  // weekly totals
  const week = Array.from({length:7}).map((_,i)=>({ day: i, spent: 0 }));
  last30.forEach(t => {
    const d = new Date(t.date);
    const diff = Math.floor((Date.now() - d.getTime())/(24*3600*1000));
    if (diff < 7) {
      week[6-diff].spent += (t.type === 'expense' ? t.amount : -t.amount);
    }
  });
  res.json({ totals, weekly: week, transactions: last30.slice(0,200) });
});

/* ----- PDF INVOICE ----- */
app.post('/invoice', (req, res) => {
  const { toName, items = [], invoiceNo = uuidv4(), date = new Date().toISOString() } = req.body;
  const doc = new PDFDocument();
  res.setHeader('Content-disposition', `attachment; filename=invoice-${invoiceNo}.pdf`);
  res.setHeader('Content-type', 'application/pdf');
  doc.fontSize(20).text('NITYALXMI Invoice', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Invoice No: ${invoiceNo}`);
  doc.text(`Date: ${date}`);
  doc.text(`To: ${toName}`);
  doc.moveDown();
  let total = 0;
  items.forEach((it, idx) => {
    doc.text(`${idx+1}. ${it.desc} - ₹${it.amount}`);
    total += Number(it.amount);
  });
  doc.moveDown();
  doc.fontSize(14).text(`Total: ₹${total}`, { align: 'right' });
  doc.end();
  doc.pipe(res);
});

/* ----- FRAUD ----- */
app.post('/fraud/check', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Provide text' });
  const patterns = ['loan','scam','fraud','urgent transfer','wire to','private key','password','click here'];
  const found = patterns.filter(p => text.toLowerCase().includes(p));
  const risk = found.length > 0 ? 'high' : 'low';
  const db = readDb();
  const entry = { id: uuidv4(), text, found, risk, date: new Date().toISOString() };
  db.fraud_logs.unshift(entry);
  writeDb(db);
  res.json({ risk, found, tips: found.length > 0 ? [
    'Do not share OTP/password',
    'Verify sender identity',
    'Avoid urgent transfer requests'
  ] : ['Looks safe. Keep monitoring.'] });
});

/* ----- EXPORT CSV ----- */
app.get('/export', (req, res) => {
  const db = readDb();
  const csvWriter = createObjectCsvWriter({
    path: '/tmp/transactions_export.csv',
    header: [
      {id:'id', title:'id'},
      {id:'type', title:'type'},
      {id:'amount', title:'amount'},
      {id:'category', title:'category'},
      {id:'date', title:'date'},
      {id:'note', title:'note'}
    ]
  });
  csvWriter.writeRecords(db.transactions).then(() => {
    res.download('/tmp/transactions_export.csv');
  }).catch(err => res.status(500).json({ err: err.message }));
});


/* ----- FAMILY MODULE ----- */
// Add a family member (pending approval)
app.post('/family/add', (req, res) => {
  const { name, email, role } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'name & email required' });
  const db = readDb();
  const member = {
    id: 'fam_' + Date.now(),
    name,
    email,
    role: role || 'member',
    approved: false,
    createdAt: new Date().toISOString(),
    transactions: []
  };
  db.family = db.family || [];
  db.family.unshift(member);
  writeDb(db);
  res.json(member);
});

// Approve a family member
app.post('/family/approve', (req, res) => {
  const { id } = req.body;
  const db = readDb();
  db.family = db.family || [];
  const m = db.family.find(x => x.id === id);
  if (!m) return res.status(404).json({ error: 'member not found' });
  m.approved = true;
  writeDb(db);
  res.json(m);
});

// List family members
app.get('/family', (req, res) => {
  const db = readDb();
  db.family = db.family || [];
  res.json(db.family);
});

// Get a member's transactions (personal + shared)
app.get('/family/:id/transactions', (req, res) => {
  const id = req.params.id;
  const db = readDb();
  db.family = db.family || [];
  const member = db.family.find(x => x.id === id);
  if (!member) return res.status(404).json({ error: 'member not found' });
  const shared = db.transactions.filter(t => t.by === id);
  res.json({ personal: member.transactions || [], shared });
});

// Add a transaction on behalf of a family member (personal / shared)
app.post('/family/:id/transactions', (req, res) => {
  const id = req.params.id;
  const { type, amount, category, note, shared } = req.body;
  const db = readDb();
  db.family = db.family || [];
  const member = db.family.find(x => x.id === id);
  if (!member) return res.status(404).json({ error: 'member not found' });
  const tx = { id: uuidv4(), type, amount: Number(amount), category: category || 'general', note: note || '', by: id, date: new Date().toISOString() };
  // If shared, put in global transactions; else put in member.transactions
  if (shared) {
    db.transactions.unshift(tx);
  } else {
    member.transactions.unshift(tx);
  }
  // Adjust account balance if expense/income applies to main account
  if (type === 'expense') {
    db.account.balance -= Number(amount);
    if (db.account.balance < db.account.minBalance) {
      // rollback
      db.account.balance += Number(amount);
      return res.status(400).json({ error: 'Insufficient funds (would fall below reserved minBalance)' });
    }
  } else if (type === 'income') {
    db.account.balance += Number(amount);
  }
  writeDb(db);
  res.json({ tx, member, account: db.account });
});

/* ----- Generic endpoints ----- */
app.get('/', (req, res) => {
  res.send({ status: 'NITYALXMI API', version: '1.0.0' });
});

/* ----- Start server ----- */
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`NITYALXMI backend running on port ${PORT}`);
});
