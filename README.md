# ຮ້ານ Lao Handmade — Lab 7: Loading data with useEffect

Starter for Lab 7. The shop's products no longer live in the code — they come from a
small pretend API that runs inside `npm run dev`.

```
npm install
npm run dev
```

Open `src/App.jsx` — the TODO comments are the 4 checkpoints.
`src/api.js` holds the API address. You do NOT need to edit `vite.config.js`.

| Address | What it returns |
|---|---|
| `/api/products` | the 8 products, after about 1.2 seconds |
| `/api/products?empty=1` | an empty list `[]` |
| `/api/products?fail=1` | an HTTP 500 error |
| add `&delay=3000` | a slower answer (milliseconds) |

The API only exists while `npm run dev` is running (not in `npm run build`).
