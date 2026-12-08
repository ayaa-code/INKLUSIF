# Ruang Fisika — LKPD Digital

Aplikasi web aksesibel untuk materi Posisi, Jarak, dan Perpindahan. Beranda adalah satu-satunya pemilih enam fitur; tidak ada sidebar. LKPD digital mencakup kisi-kisi, 10 soal pilihan ganda, penilaian otomatis berdasarkan kunci jawaban, dan pembahasan yang dibuka setelah jawaban dikirim.

## Menjalankan secara lokal

Gunakan Node.js 18 atau lebih baru. Dari folder ini:

```powershell
node server.mjs
```

Buka `http://127.0.0.1:4173`. Setelah 10 soal dikirim, server menghitung nilai, menyimpan percobaan, dan membuka kunci jawaban. Jawaban percobaan terkunci; tombol **Coba lagi** memulai percobaan baru tanpa menghapus nilai sebelumnya. Nama samaran dikunci pada browser setelah pengiriman pertama agar percobaan ulang masuk ke pengguna yang sama. Tombol **Lihat papan skor kelas** menampilkan skor terbaik tiap nama samaran. Gunakan nama samaran, bukan nama lengkap atau data pribadi; gunakan browser/perangkat berbeda untuk setiap siswa.

Skor tersimpan di `submissions.json` pada server yang sama. Agar seluruh siswa melihat papan skor bersama, deploy satu server untuk semua siswa dan gunakan penyimpanan persisten yang dapat ditulis server. Untuk menerima koneksi melalui jaringan hosting:

```powershell
$env:HOST = "0.0.0.0"
node server.mjs
```

Server lokal yang hanya berjalan di `127.0.0.1` belum dapat mengumpulkan skor pengguna dari internet. PDF LKPD yang dapat diunduh hanya memuat soal, sehingga kunci tetap tersembunyi sampai jawaban dikirim.

## Audio ElevenLabs (opsional)

Server meminta audio ke model `eleven_multilingual_v2`. MP3 narasi yang berhasil dibuat disimpan di `.audio-cache` pada server agar dapat diputar ulang tanpa membuat ulang audio. API key tidak pernah dikirim ke browser. Atur kredensial di proses server, jangan menaruhnya di `app.js`, HTML, atau repositori:

```powershell
$env:ELEVENLABS_API_KEY = "isi-api-key-di-terminal-lokal"
$env:ELEVENLABS_VOICE_ID = "voice-id-yang-sudah-dipilih-dan-diuji"
node server.mjs
```

Pilih dan uji suara perempuan berbahasa Indonesia yang sesuai di akun ElevenLabs sebelum menetapkan `ELEVENLABS_VOICE_ID`. Sampel suara belum dapat diuji tanpa kredensial dan voice ID. Jika server audio belum tersedia, aplikasi menyampaikan statusnya lalu menggunakan suara bahasa Indonesia dari perangkat bila tersedia. Kualitas, karakter, dan gender suara fallback bergantung pada suara yang terpasang di browser/OS.

## Aksesibilitas dan pintasan

- Tab / Shift+Tab berpindah fokus; Enter atau Spasi mengaktifkan kontrol.
- `1` Panduan Guru; `2` Panduan Siswa; `3` LKPD; `4` Materi Pembelajaran; `5` Tentang; `6` Bantuan dan Petunjuk. Pintasan angka tidak mengambil alih pengetikan pada kolom isian.
- `Esc` kembali ke Beranda; `Spasi` jeda/lanjut audio saat tidak fokus pada kontrol; `R` ulangi; `X` hentikan.
- Tombol **Halaman sebelumnya**, **Kembali ke Beranda**, dan tombol navigasi bagian tersedia tanpa mouse. Perubahan halaman diumumkan melalui fokus judul dan area status untuk pembaca layar.
- Di halaman informasi LKPD, tombol **Langsung ke soal pilihan ganda** membuka soal pertama. Setiap soal memiliki tombol **Soal sebelumnya** dan **Soal berikutnya** yang memindahkan fokus ke soal tujuan.
- Narasi otomatis tidak aktif secara default untuk mencegah audio bertumpuk dengan NVDA; pengguna dapat menyalakannya di dalam fitur. Kontrol narasi (Text-to-Speech) tetap terpisah dari pengenalan perintah suara.
- Tombol mikrofon mengaktifkan/menonaktifkan SpeechRecognition berbahasa Indonesia. Perintah navigasi: “Buka beranda”, “Buka panduan guru”, “Buka panduan siswa”, “Buka LKPD”, “Buka materi”, “Buka tentang”, “Buka bantuan”, “Halaman selanjutnya”, “Halaman sebelumnya”, dan “Kembali”. Pada bagian LKPD yang bukan soal: gunakan “Halaman selanjutnya” atau “Halaman sebelumnya”. Pada soal LKPD: “Pilih A/B/C/D”, “Ulangi soal”, “Baca pilihan”, “Soal berikutnya”, “Soal sebelumnya”, dan “Ulangi jawaban”. Perintah dikenali meski didahului kata seperti “tolong”, dan pembacaaan beberapa alternatif SpeechRecognition membantu mengatasi salah tangkap. Jika tidak dikenali, status menampilkan ucapan yang tertangkap beserta contoh perintah.
- Pengenalan suara memerlukan browser yang mendukung Web Speech API, izin mikrofon, serta koneksi yang sesuai kebijakan browser. Jika tidak tersedia, tombol mikrofon menjelaskan keterbatasannya; seluruh navigasi keyboard dan kontrol narasi tetap dapat digunakan.

Soal penilaian final dan identitas pengembang belum ditentukan; konten menyediakan struktur yang dapat ditinjau dan diperbarui guru.
