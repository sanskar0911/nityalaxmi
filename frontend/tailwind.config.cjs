module.exports = {
  content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3D5AFE',
        secondary: '#00C4FF',
        accent: '#7C4DFF',
        success: '#00C853',
        warning: '#FFAB00',
        error: '#FF5252',
        bgLight: '#F7F9FC',
        bgDark: '#0A0E14'
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif']
      },
      backgroundImage: {
        'blue-aqua': 'linear-gradient(90deg,#3D5AFE,#00C4FF)',
        'purple-magenta': 'linear-gradient(90deg,#7C4DFF,#FF2DAA)'
      }
    }
  },
  plugins: []
}
