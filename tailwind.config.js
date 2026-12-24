/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          brown: "#7C3E49",
          rose: "#B8737C",
          soft: "#C08B87",
          tint: "#F6E7E4",
          cream: "#FDF9F5",
          charcoal: "#231C1A",
        },
        ink: "#231C1A",
        muted: "#7A6D69",
        line: "#EADFD8",
        status: {
          pending: "#FFE083",
          "pending-b": "#E0A800",
          review: "#A5E8F2",
          "review-b": "#1CA5BD",
          approved: "#A9E2B9",
          "approved-b": "#2F9E57",
          returned: "#B5D0FA",
          "returned-b": "#3B82F6",
          rejected: "#F6B1B1",
          "rejected-b": "#E03131",
        },
        success: "#2F7D4F",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(90deg, #7C3E49, #B8737C)",
      },
    },
  },
  plugins: [],
}