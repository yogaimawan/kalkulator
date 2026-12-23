# Kalkulator

Kalkulator sederhana berbasis **React + Vite**, dengan tema gelap dan tombol gaya kalkulator iOS.

🔗 **Live:** https://kalkulator-lyart-tau.vercel.app
📦 **Repo:** https://github.com/yogaimawan/kalkulator

## Fitur
- Operasi dasar: tambah, kurang, kali, bagi
- Tombol `±` (ubah tanda), `%` (persen), `AC` (reset)
- Baris ekspresi menampilkan operasi yang sedang berjalan
- Auto-format angka panjang biar nggak overflow layar

## Menjalankan secara lokal
```bash
npm install
npm run dev
```

## Build untuk production
```bash
npm run build
```

## Deploy
Project ini terhubung ke Vercel dan **auto-deploy setiap ada push ke branch `main`**:
```bash
git add .
git commit -m "pesan perubahan"
git push origin main
```
Build & deploy baru akan muncul otomatis di dashboard Vercel dalam hitungan detik.

## Struktur
```
src/
├── main.jsx     # entry point
├── App.jsx      # logic kalkulator
├── App.css      # styling tombol & layar
└── index.css    # style global (dark theme)
```

---
Dibuat lewat MCP server (lihat `../MCP-Server-Dokumentasi.md` untuk detail setup VPS, GitHub CLI, dan Vercel CLI).
