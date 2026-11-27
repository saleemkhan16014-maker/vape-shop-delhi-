export default function manifest() {
  return {
    name: "Vape Shop Delhi — Original Vapes & Same-Day Delivery",
    short_name: "Vape Shop Delhi",
    description:
      "Authentic disposable vapes, heated tobacco kits, pod systems, and nicotine salts with 2-hour same-day delivery across Delhi NCR.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#001c5c",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
