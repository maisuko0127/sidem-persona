/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#191613',
        paper: '#F4EDDF',
        'paper-deep': '#EADFCB',
        coral: '#EF563E',
        'coral-dark': '#C53B28',
        teal: '#0E7C72',
        gold: '#E5B44A',
        plum: '#66529B',
        blush: '#DD7F96',
        line: '#CEC0AA',
      },
      fontFamily: {
        sans: ['"Bahnschrift"', '"Segoe UI"', '"Microsoft YaHei"', '"PingFang SC"', 'sans-serif'],
        display: ['"Bodoni MT"', '"Didot"', '"Times New Roman"', '"Yu Mincho"', 'serif'],
        serif: ['"Yu Mincho"', '"Songti SC"', '"SimSun"', 'serif'],
        mono: ['"Cascadia Mono"', '"Consolas"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 0 rgba(25,22,19,.08), 0 18px 50px -30px rgba(25,22,19,.45)',
        hard: '5px 5px 0 #191613',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(var(--tw-rotate))' },
          '50%': { transform: 'translateY(-8px) rotate(var(--tw-rotate))' },
        },
        rise: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pop: {
          from: { opacity: '0', transform: 'scale(.96)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        marquee: 'marquee 55s linear infinite',
        'marquee-slow': 'marquee 85s linear infinite',
        float: 'float 5s ease-in-out infinite',
        rise: 'rise .6s cubic-bezier(.22,1,.36,1) both',
        pop: 'pop .35s cubic-bezier(.22,1,.36,1) both',
      },
    },
  },
  plugins: [],
};
