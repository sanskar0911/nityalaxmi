import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:4000' });

export async function createAccount(email, balance, minBalance) {
  const res = await API.post('/account', { email, balance, minBalance });
  return res.data;
}
export async function getAccount() {
  const res = await API.get('/account');
  return res.data;
}
export async function topup(amount) {
  const res = await API.post('/account/topup', { amount });
  return res.data;
}
export async function postTransaction(payload) {
  const res = await API.post('/transactions', payload);
  return res.data;
}
export async function getTransactions() {
  const res = await API.get('/transactions');
  return res.data;
}
export async function getInvestments() {
  const res = await API.get('/investments');
  return res.data;
}
export async function invest(payload) {
  const res = await API.post('/invest', payload);
  return res.data;
}
export async function getPortfolio() {
  const res = await API.get('/portfolio');
  return res.data;
}
export async function getBudgets() {
  const res = await API.get('/budgets');
  return res.data;
}
export async function postBudget(payload) {
  const res = await API.post('/budgets', payload);
  return res.data;
}
export async function getGoals() {
  const res = await API.get('/goals');
  return res.data;
}
export async function postGoal(payload) {
  const res = await API.post('/goals', payload);
  return res.data;
}
export async function parseOCR(text) {
  const res = await API.post('/ocr/parse', { text });
  return res.data;
}
export async function getAnalytics() {
  const res = await API.get('/analytics/summary');
  return res.data;
}
export async function generateInvoice(payload) {
  const res = await API.post('/invoice', payload, { responseType: 'blob' });
  return res.data;
}
export async function fraudCheck(text) {
  const res = await API.post('/fraud/check', { text });
  return res.data;
}
