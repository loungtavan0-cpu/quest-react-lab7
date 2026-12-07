// The products now come from the API (see server/products.json and vite.config.js).

export const categories = ["ເຄື່ອງດື່ມ", "ເຄື່ອງນຸ່ງ", "ເຄື່ອງໃຊ້"];

export function formatKip(n) {
  return n.toLocaleString("en-US") + " ₭";
}
