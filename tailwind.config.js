/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0B0D10',
          secondary: '#11141A',
          card: '#161920',
          cardHover: '#1C2029',
          border: '#262B36',
          borderHover: '#374151',
          accent: '#F59E0B',
          accentHover: '#D97706',
          textPrimary: '#FFFFFF',
          textSecondary: '#9CA3AF',
          textMuted: '#6B7280',
          whatsapp: '#25D366',
          whatsappHover: '#1EBE5D',
          star: '#FBBF24',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        accent: '0 8px 24px rgba(245, 158, 11, 0.22)',
      },
    },
  },
  plugins: [],
};
