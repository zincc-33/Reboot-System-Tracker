# Memasang REBOOT di Android tanpa biaya

Isi paket ini: `index.html` (aplikasi), `manifest.webmanifest` (data aplikasi), `sw.js` (agar bisa dibuka tanpa internet), folder `icons`, `fonts`, dan `hero.jpg`. Semua file harus diunggah bersama, dengan susunan folder yang sama.

## 1. Taruh di hosting gratis (pilih satu)

### GitHub Pages (paling stabil)
1. Buat akun di github.com, lalu buat repositori baru berstatus Public, misalnya `reboot`.
2. Unggah **semua isi** folder ini (bukan zip-nya) lewat tombol "Add file > Upload files".
3. Buka Settings > Pages. Pada "Build and deployment", pilih Deploy from a branch, branch `main`, folder `/ (root)`, lalu Save.
4. Tunggu beberapa menit. Alamatnya berbentuk `https://namamu.github.io/reboot/`.

### Cloudflare Pages atau Netlify
Keduanya punya paket gratis dan bisa menerima unggahan folder langsung dari dashboard mereka. Menu dan batas paket gratis bisa berubah, jadi ikuti petunjuk terbaru di situs masing-masing.

Apa pun pilihannya, alamatnya harus HTTPS (ketiganya sudah otomatis HTTPS). Tanpa HTTPS, aplikasi tidak bisa dipasang.

## 2. Pasang di HP Android
1. Buka alamatnya di **Chrome**.
2. Ketuk menu titik tiga di pojok kanan atas, lalu pilih **Instal aplikasi** (atau **Tambahkan ke layar utama**).
3. Ikon api oranye muncul di layar utama. Aplikasi terbuka layar penuh tanpa bilah alamat, dan tetap bisa dibuka tanpa internet.

Untuk membagikan ke penguji, kirim alamatnya lewat WhatsApp atau buat kode QR gratis dari alamat itu.

## 3. Mengirim pembaruan
1. Ganti file yang berubah di hosting.
2. Buka `sw.js` dan naikkan angka versi, misalnya `reboot-v1` menjadi `reboot-v2`. Tanpa ini, pengguna bisa terus melihat versi lama.
3. Pengguna cukup membuka aplikasi dua kali untuk mendapat versi baru.

## 4. Yang perlu kamu tahu
- Data dan akun tersimpan di browser HP masing-masing. Pindah HP atau menghapus data Chrome berarti data hilang, dan tidak ada sinkronisasi.
- Aplikasi ini tidak mengirim data pengguna ke mana pun.
- Sebelum dibagikan, tulis keterangan singkat: hanya untuk usia 18 tahun ke atas, bukan layanan medis, dan data tersimpan di perangkat.
- Uji di beberapa HP dan versi Chrome sebelum dibagikan luas.
