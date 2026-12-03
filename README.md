# Coding Lyric Studio V5 PWA

1. Ekstrak ZIP. Buat repository public baru di GitHub, misalnya coding-lyric-studio. Upload isi ZIP langsung ke root repo, bukan folder induk atau ZIP. Commit.
2. Settings > Pages > Deploy from a branch > main > / (root) > Save. Buka URL HTTPS hasil deployment.
3. Di Chrome Android: menu ⋮ > Tambahkan ke layar utama / Instal aplikasi.
4. Upload audio, gunakan Tiny dan pilih bahasa vokal. Coba potongan 15–30 detik. Jika gagal, buka diagnostik > Tes koneksi AI.

Model diunduh saat pertama digunakan. Audio diproses lokal. Shell aplikasi bisa dibuka offline setelah cache berhasil; AI offline tidak dijamin. Tes koneksi tidak menguji inferensi model.

Uji lokal: python -m http.server 8000, buka http://localhost:8000. AI tidak bisa digunakan dari content:// atau file://.
