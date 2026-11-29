# 🎬 YouTube Gemini Panel Resizer

Ekstensi Chrome untuk memperlebar dan memaksimalkan panel **"Tanyakan Gemini"** di YouTube, sehingga lebih nyaman untuk membaca rangkuman dan berinteraksi dengan AI.

## 📸 Preview

**Mode Maximize (50% Lebar Layar)**
![Mode Maximize](screenshots/screenshot-maximize.png)

**Mode Full Screen (100% Layar)**
![Mode Full Screen](screenshots/screenshot-fullscreen.png)

---

## ✨ Fitur Utama

- **5 Mode Tampilan**: 
  - 📏 **Normal**: Default YouTube
  - ↔️ **Wide**: Lebar 600px
  - ⟷️ **Extra Wide**: Lebar 800px
  - ⛶ **Maximize**: Lebar 50% layar
  - ⊞ **Full Screen**: Lebar & tinggi 100% (di bawah header)
- **Floating Toggle Button**: Tombol melayang di pojok kanan bawah untuk berpindah mode dengan cepat (klik untuk *cycle*).
- **Popup Menu**: Pilih mode secara manual melalui ikon ekstensi di toolbar.
- **Auto-Save**: Mode terakhir yang dipilih akan tersimpan otomatis.

## 🚀 Cara Install

1. Download atau clone repository ini ke komputer Anda.
2. Buka browser Chrome, ketik `chrome://extensions/` di address bar.
3. Aktifkan **Developer mode** (toggle di pojok kanan atas).
4. Klik tombol **Load unpacked**.
5. Pilih folder `gemini-panel-resizer` (folder yang berisi `manifest.json`).

## 🎮 Cara Pakai

1. Buka video YouTube apa saja dan klik tombol **"Tanyakan Gemini"** untuk memunculkan panel di sebelah kanan.
2. **Cara Cepat**: Klik tombol bulat melayang (⇔) di pojok kanan bawah layar untuk berpindah mode secara berurutan.
3. **Cara Manual**: Klik ikon *Extensions* (puzzle) di toolbar Chrome -> Pilih **YouTube Gemini Panel Resizer** -> Klik mode yang diinginkan.

## 📁 Struktur Folder

```text
gemini-panel-resizer/
├── manifest.json      # Konfigurasi utama ekstensi
├── content.js         # Logika utama (inject & toggle)
├── styles.css         # CSS untuk mengatur lebar panel
├── popup.html         # Tampilan menu popup
├── popup.js           # Logika menu popup
├── icons/             # Ikon ekstensi (16x16, 48x48, 128x128)
├── screenshots/       # Folder screenshot preview
│   ├── screenshot-maximize.png
│   └── screenshot-fullscreen.png
└── README.md          # Dokumentasi ini
```

## 🛠️ Troubleshooting

- **Panel tidak berubah lebar?** Pastikan Anda sudah me-refresh halaman YouTube (`F5`) setelah mengaktifkan/mengubah mode.
- **Tombol floating tidak muncul?** Tunggu beberapa detik hingga halaman YouTube selesai memuat sepenuhnya, atau coba reload halaman.
- **Ingin reset ke default?** Buka popup ekstensi dan pilih mode **Normal**.

## 📄 Lisensi

MIT License. Bebas digunakan dan dimodifikasi untuk keperluan pribadi.