module.exports = {
  content: ['./index.html', './privacy.html', './terms.html', './hair/index.html', './infrared-sauna/index.html'],
  theme: {
    extend: {
      colors: {
        navy: '#346987',
        navymd: '#2a546e',
        navylt: '#61a9c7',
        gold: '#f1c279',
        goldlt: '#f8dfa0',
        golddk: '#aa7e3b',
        goldink: '#7a5818',
        goldon: '#fff4dc',
        cream: '#f5f7f8',
        offwhite: '#e8edf0',
        ink: '#163044',
        ivory: '#fff8ef',
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.875rem', { lineHeight: '1.35rem' }],
        sm: ['1rem', { lineHeight: '1.7rem' }],
      },
    },
  },
  plugins: [],
};
