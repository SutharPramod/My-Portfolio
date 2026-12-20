module.exports = {
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      keyframes: {
        fillWater: { '0%': { height: '0%' }, '50%': { height: '100%' }, '100%': { height: '0%' } },
        burst: { '0%': { transform: 'scale(0)', opacity: 1 }, '100%': { transform: 'scale(1.5)', opacity: 0 } },
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
        pulseScale: { '0%,100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.5)' } },
      },
      animation: {
        fillWater: 'fillWater 3s infinite',
        burst: 'burst 2s infinite',
        blink: 'blink 1s infinite',
        pulseScale: 'pulseScale 1.5s infinite',
      },
    },
  },
};