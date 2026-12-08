"use strict";

const features = [
  {
    id: "teacher",
    number: "1",
    title: "Panduan Penggunaan Peta Taktil (Untuk Guru)",
    icon: "📘",
    description: "Panduan guru dalam memfasilitasi pembelajaran menggunakan peta taktil.",
    sections: [
      { title: "A. Tujuan Penggunaan", text: "Peta Taktil membantu guru memfasilitasi pembelajaran Fisika pada materi gerak, khususnya konsep posisi, jarak, perpindahan, waktu tempuh, dan kelajuan rata-rata bagi peserta didik tunanetra melalui eksplorasi menggunakan indra peraba." },
      {
        title: "B. Persiapan Pembelajaran",
        listTitle: "Daftar persiapan",
        orderedList: true,
        list: [
          "Pastikan papan, simbol lokasi, dan jalur dapat dikenali dengan jelas melalui sentuhan.",
          "Siapkan legenda yang menjelaskan arti setiap simbol lokasi.",
          "Pastikan setiap garis putus-putus pada jalur mewakili jarak 5 meter.",
          "Siapkan LKPD beserta informasi waktu tempuh yang diperlukan."
        ]
      },
      {
        title: "C. Langkah-Langkah Penggunaan",
        groups: [
          {
            title: "Tahap 1 — Pengenalan Media",
            list: [
              "Jelaskan tujuan dan fungsi peta taktil.",
              "Arahkan peserta didik untuk mengenali simbol, legenda, dan jalur melalui sentuhan."
            ]
          },
          {
            title: "Tahap 2 — Eksplorasi Media",
            list: [
              "Arahkan peserta didik memahami instruksi dalam LKPD.",
              "Minta peserta didik menentukan titik awal dan tujuan.",
              "Bimbing peserta didik menelusuri jalur dan menghitung garis putus-putus yang dilewati."
            ]
          },
          {
            title: "Tahap 3 — Penyelesaian LKPD",
            list: [
              "Arahkan peserta didik mencatat dan menghitung hasil eksplorasi.",
              "Minta peserta didik menggunakan hasil eksplorasi untuk menjawab pertanyaan dalam LKPD.",
              "Berikan bantuan seperlunya tanpa langsung memberikan jawaban agar peserta didik dapat belajar secara mandiri."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "student",
    number: "2",
    title: "Panduan Penggunaan Peta Taktil (Untuk Siswa)",
    icon: "🎧",
    description: "Panduan meraba dan menelusuri peta taktil untuk memahami perjalanan.",
    sections: [
      { title: "A. Tujuan Penggunaan", text: "Peta Taktil membantu kamu memahami konsep jarak, perpindahan, dan waktu tempuh dengan cara meraba dan menelusuri jalur perjalanan menggunakan jari." },
      {
        title: "B. Cara Menggunakan",
        text: "Ikuti langkah-langkah berikut untuk menggunakan peta taktil.",
        listTitle: "Langkah penggunaan",
        orderedList: true,
        list: [
          "Kenali papan peta: Raba seluruh permukaan papan secara perlahan untuk mengetahui bentuk dan bagian-bagiannya.",
          "Pelajari simbol dan legenda: Kenali simbol berdasarkan bentuk dan teksturnya, seperti rumah, sekolah, toko, dan halte.",
          "Tentukan perjalanan: Perhatikan titik awal dan titik tujuan sesuai instruksi dalam LKPD.",
          "Telusuri jalur: Letakkan jari pada titik awal, kemudian ikuti jalur hingga sampai ke tujuan.",
          "Hitung jarak: Hitung setiap garis putus-putus yang dilewati selama perjalanan.",
          "Catat hasilnya: Gunakan hasil perhitungan untuk menjawab pertanyaan dalam LKPD. Jika ada beberapa jalur, telusuri dan bandingkan jaraknya."
        ]
      },
      {
        title: "C. Hal yang Perlu Diingat",
        listTitle: "Hal yang perlu diingat",
        list: [
          "Jarak: Setiap satu garis putus-putus mewakili 5 meter. Kalikan jumlah garis yang dilewati dengan 5 meter untuk mendapatkan jarak perjalanan.",
          "Perpindahan: Perhatikan posisi awal dan posisi akhir serta arah perpindahannya.",
          "Waktu tempuh: Gunakan informasi waktu yang tersedia dalam LKPD.",
          "Kelajuan rata-rata: Dihitung dengan membagi jarak total dengan waktu tempuh."
        ]
      }
    ]
  },
  {
    id: "worksheet",
    number: "3",
    title: "LKPD",
    icon: "📝",
    description: "LKPD asesmen posisi, jarak, dan perpindahan berbasis papan peta taktil.",
    sections: [
      {
        title: "A. Identitas Modul & Tujuan Pembelajaran",
        blocks: [
          { type: "paragraph", text: "PERANGKAT ASESMEN PEMBELAJARAN MENDALAM • KURIKULUM MERDEKA\nKisi-Kisi dan Soal LKPD\nMateri: Posisi, Jarak, dan Perpindahan (Gerak 2 Dimensi) Berbasis Media Papan Peta Taktil" },
          { type: "download", text: "Unduh PDF LKPD", href: "LKPD.pdf" },
          {
            type: "table",
            caption: "Identitas modul dan asesmen",
            headers: ["Komponen", "Keterangan"],
            rowHeader: true,
            rows: [
              ["Satuan Pendidikan / Jenjang", "SLB – SMALB Tunanetra (Hambatan Penglihatan) – Kelas X"],
              ["Mata Pelajaran / Topik", "Fisika / Posisi, Jarak, dan Perpindahan (Gerak 2 Dimensi)"],
              ["Capaian Pembelajaran (CP)", "Menganalisis gerak 2 dimensi"],
              ["Media Pembelajaran", "Papan Peta Taktil (8 simbol lokasi timbul, jalur bertekstur, skala 1 garis putus-putus = 5 meter)"],
              ["Jenis & Bentuk Asesmen", "Asesmen Formatif LKPD • Pilihan Ganda Berkesinambungan (10 Soal)"]
            ]
          },
          { type: "heading", text: "Tujuan Pembelajaran (TP)" },
          {
            type: "list",
            ordered: true,
            items: [
              "Peserta didik mampu menentukan posisi, jarak, dan perpindahan suatu benda pada bidang dua dimensi secara tepat.",
              "Peserta didik mampu menganalisis perbedaan antara jarak dan perpindahan dalam peristiwa gerak sehari-hari secara runtut."
            ]
          }
        ]
      },
      {
        title: "B. Legenda Lokasi pada Papan Peta Taktil",
        blocks: [
          { type: "paragraph", text: "PDF sumber tidak menyertakan gambar, diagram, atau ilustrasi peta. Bentuk simbol dan posisi lokasi yang disebutkan dalam dokumen dijelaskan melalui tabel legenda berikut." },
          {
            type: "table",
            caption: "Legenda lokasi, deskripsi bentuk simbol, dan posisi pada papan",
            headers: ["No.", "Bentuk Simbol Taktil", "Posisi pada Papan", "Nama Lokasi"],
            rows: [
              ["1", "Bentuk rumah", "Sisi atas (tengah-kanan)", "Rumah"],
              ["2", "Bintang 4 sudut", "Sisi atas (tengah-kiri)", "Universitas"],
              ["3", "Kotak / Persegi", "Sisi kiri atas", "Supermarket"],
              ["4", "Bulat / Lingkaran", "Sisi kiri tengah", "Taman"],
              ["5", "Segitiga", "Sisi kiri bawah", "Pasar"],
              ["6", "Tanda Plus (+)", "Sisi bawah (tengah-kiri)", "Rumah Sakit"],
              ["7", "Segi Delapan (Oktagon)", "Sisi kanan bawah", "Sekolah"],
              ["8", "Love / Hati", "Sisi kanan tengah", "Stasiun"]
            ]
          }
        ]
      },
      {
        title: "C. Kisi-Kisi & Indikator Soal LKPD (Pilihan Ganda Berkesinambungan)",
        blocks: [
          {
            type: "table",
            caption: "Kisi-kisi, indikator, dan nomor soal",
            headers: ["No.", "Tujuan Pembelajaran", "Indikator Soal", "No. Soal"],
            rowHeader: true,
            rows: [
              ["1", "TP 1: Menentukan posisi, jarak, dan perpindahan 2D", "Peserta didik dapat mengidentifikasi simbol bentuk rumah sebagai posisi awal perjalanan pada papan peta taktil.", "1"],
              ["2", "TP 1: Menentukan posisi, jarak, dan perpindahan 2D", "Peserta didik dapat menentukan urutan simbol lokasi (Rumah, Universitas, Supermarket, Taman, Pasar) sepanjang lintasan yang diraba.", "2"],
              ["3", "TP 1: Menentukan posisi, jarak, dan perpindahan 2D", "Peserta didik dapat menghitung jumlah total garis putus-putus pada rute perjalanan dari Rumah melewati Pasar hingga Rumah Sakit.", "3"],
              ["4", "TP 1: Menentukan posisi, jarak, dan perpindahan 2D", "Peserta didik dapat menghitung jarak tempuh total berdasarkan jumlah garis putus-putus dengan skala 1 garis = 5 meter.", "4"],
              ["5", "TP 1: Menentukan posisi, jarak, dan perpindahan 2D", "Peserta didik dapat menghitung besar perpindahan 2 dimensi (lintasan siku-siku) dari Rumah Sakit menuju Sekolah.", "5"],
              ["6", "TP 2: Menganalisis perbedaan jarak & perpindahan", "Peserta didik dapat membandingkan besar jarak dan perpindahan pada dua jalur berbeda dari Sekolah menuju Stasiun.", "6"],
              ["7", "TP 2: Menganalisis perbedaan jarak & perpindahan", "Peserta didik dapat menganalisis waktu tempuh perjalanan dari Sekolah menuju Stasiun berdasarkan data jarak dan kelajuan.", "7"],
              ["8", "TP 2: Menganalisis perbedaan jarak & perpindahan", "Peserta didik dapat membandingkan kelajuan rata-rata pada dua segmen perjalanan antar-gedung berdasarkan data jarak dan waktu.", "8"],
              ["9", "TP 2: Menganalisis perbedaan jarak & perpindahan", "Peserta didik dapat mengevaluasi rute pulang paling efisien dari Stasiun kembali ke Rumah berdasarkan konsep jarak.", "9"],
              ["10", "TP 2: Menganalisis perbedaan jarak & perpindahan", "Peserta didik dapat menyimpulkan perbedaan utama antara jarak dan perpindahan setelah menjelajahi seluruh gedung kembali ke titik awal.", "10"]
            ]
          }
        ]
      },
      {
        title: "D. Naskah Soal LKPD — Petunjuk Pengerjaan dan Soal 1–5",
        blocks: [
          { type: "paragraph", text: "Petunjuk Pengerjaan: Raba papan peta taktil di depanmu dan ikuti alur perjalanan berantai melewati seluruh gedung secara berurutan dari nomor 1 hingga 10. Gunakan data dari soal sebelumnya untuk menjawab soal berikutnya. (1 garis putus-putus = 5 meter)." },
          {
            type: "questions",
            items: [
              {
                number: 1,
                prompt: "Raba sisi atas papan peta taktil sebagai titik awal perjalananmu. Lokasi Rumah ditandai oleh simbol berbentuk ....",
                options: [
                  { letter: "A", text: "Bintang" },
                  { letter: "B", text: "Bentuk rumah" },
                  { letter: "C", text: "Segi delapan" },
                  { letter: "D", text: "Kotak" }
                ]
              },
              {
                number: 2,
                prompt: "Dari Rumah (bentuk rumah), kamu bergerak ke kiri menuju Universitas (bintang), lalu menyusuri sisi kiri papan ke bawah melewati Supermarket (kotak) dan Taman (bulat) hingga berhenti di Pasar (segitiga) (Rute A). Urutan simbol yang kamu raba secara berurutan adalah ....",
                options: [
                  { letter: "A", text: "Bentuk rumah – Bintang – Kotak – Bulat – Segitiga" },
                  { letter: "B", text: "Bentuk rumah – Kotak – Bintang – Segitiga – Bulat" },
                  { letter: "C", text: "Bintang – Bentuk rumah – Bulat – Kotak – Segitiga" },
                  { letter: "D", text: "Bentuk rumah – Love – Segi delapan – Tanda plus – Segitiga" }
                ]
              },
              {
                number: 3,
                prompt: "Sepanjang Rute A (Rumah → Universitas → Supermarket → Taman → Pasar), kamu melewati total 12 garis putus-putus. Jika perjalanan dilanjutkan dari Pasar (segitiga) menuju Rumah Sakit (tanda plus) di sisi bawah papan melewati 4 garis putus-putus lagi, jumlah seluruh garis putus-putus yang telah diraba dari Rumah hingga Rumah Sakit adalah ....",
                options: [
                  { letter: "A", text: "12 garis" },
                  { letter: "B", text: "14 garis" },
                  { letter: "C", text: "16 garis" },
                  { letter: "D", text: "18 garis" }
                ]
              },
              {
                number: 4,
                prompt: "Berdasarkan total garis pada soal nomor 3 (1 garis = 5 meter), total jarak lintasan yang ditempuh dari Rumah hingga tiba di Rumah Sakit melalui Rute A adalah ....",
                options: [
                  { letter: "A", text: "60 meter" },
                  { letter: "B", text: "70 meter" },
                  { letter: "C", text: "80 meter" },
                  { letter: "D", text: "90 meter" }
                ]
              },
              {
                number: 5,
                prompt: "Dari Rumah Sakit (tanda plus), kamu melanjutkan perjalanan ke Sekolah (segi delapan) di pojok kanan bawah papan dengan bergerak ke kanan sejauh 15 meter (3 garis) lalu tegak lurus ke bawah sejauh 20 meter (4 garis). Besar perpindahan (tarikan garis lurus dari Rumah Sakit ke Sekolah) adalah ....",
                options: [
                  { letter: "A", text: "5 meter" },
                  { letter: "B", text: "25 meter" },
                  { letter: "C", text: "35 meter" },
                  { letter: "D", text: "50 meter" }
                ]
              }
            ]
          }
        ]
      },
      {
        title: "D. Naskah Soal LKPD — Soal 6–10",
        blocks: [
          {
            type: "questions",
            items: [
              {
                number: 6,
                prompt: "Dari Sekolah (segi delapan), kamu menuju Stasiun (love) di sisi kanan tengah papan melalui dua pilihan jalur: Jalur 1 (lewat persimpangan tengah, jarak = 30 meter) dan Jalur 2 (menyusuri sisi kanan langsung, jarak = 15 meter). Perbandingan jarak dan perpindahan kedua jalur tersebut adalah ....",
                options: [
                  { letter: "A", text: "Jarak Jalur 1 dan Jalur 2 sama, tetapi perpindahannya berbeda" },
                  { letter: "B", text: "Jarak Jalur 1 (30 m) lebih panjang daripada Jalur 2 (15 m), tetapi perpindahan keduanya sama (15 m)" },
                  { letter: "C", text: "Jarak dan perpindahan kedua jalur sama-sama bernilai 30 meter" },
                  { letter: "D", text: "Perpindahan Jalur 1 lebih besar daripada Jalur 2 karena melewati persimpangan" }
                ]
              },
              {
                number: 7,
                prompt: "Jika kamu memilih Jalur 1 dari Sekolah menuju Stasiun (love) sejauh 30 meter dengan kelajuan tetap 0,6 m/s, waktu tempuh yang dibutuhkan untuk tiba di Stasiun adalah ....",
                options: [
                  { letter: "A", text: "30 detik" },
                  { letter: "B", text: "45 detik" },
                  { letter: "C", text: "50 detik" },
                  { letter: "D", text: "60 detik" }
                ]
              },
              {
                number: 8,
                prompt: "Perjalanan dari Rumah Sakit ke Sekolah (perpindahan lurus 25 meter) ditempuh dalam waktu 25 detik, sedangkan perjalanan dari Sekolah ke Stasiun via Jalur 1 (jarak 30 meter) ditempuh dalam waktu 50 detik. Perbandingan kelajuan rata-rata pada kedua segmen tersebut adalah ....",
                options: [
                  { letter: "A", text: "Kelajuan dari Rumah Sakit ke Sekolah (1,0 m/s) lebih besar daripada dari Sekolah ke Stasiun (0,6 m/s)" },
                  { letter: "B", text: "Kelajuan dari Sekolah ke Stasiun (1,0 m/s) lebih besar daripada dari Rumah Sakit ke Sekolah (0,6 m/s)" },
                  { letter: "C", text: "Kelajuan rata-rata pada kedua segmen perjalanan sama besar yaitu 0,8 m/s" },
                  { letter: "D", text: "Kelajuan tidak dapat dibandingkan karena simbol gedungnya berbeda" }
                ]
              },
              {
                number: 9,
                prompt: "Dari Stasiun (love), kamu ingin pulang ke Rumah (bentuk rumah) dengan kecepatan berjalan yang sama melalui dua pilihan: Rute Langsung (via persimpangan kanan atas, jarak = 35 meter) atau Rute Memutar (lewat Pasar, Taman, Supermarket, dan Universitas, jarak = 105 meter). Keputusan paling efisien agar segera tiba di Rumah adalah ....",
                options: [
                  { letter: "A", text: "Memilih Rute Langsung, karena jarak lintasannya jauh lebih pendek sehingga waktu tempuhnya lebih singkat" },
                  { letter: "B", text: "Memilih Rute Memutar, karena melewati lebih banyak gedung sehingga perpindahannya menjadi nol" },
                  { letter: "C", text: "Memilih Rute Langsung maupun Rute Memutar sama cepat, karena perpindahannya sama-sama 25 meter" },
                  { letter: "D", text: "Memilih Rute Memutar, karena kelajuan berjalan otomatis meningkat saat melewati Taman" }
                ]
              },
              {
                number: 10,
                prompt: "Setelah menjelajahi seluruh rute yang menghubungkan Rumah, Universitas, Supermarket, Taman, Pasar, Rumah Sakit, Sekolah, dan Stasiun hingga kembali lagi ke Rumah, simpulan paling tepat mengenai jarak dan perpindahan adalah ....",
                options: [
                  { letter: "A", text: "Saat kembali ke titik awal (Rumah), jarak tempuh bernilai puluhan meter sedangkan perpindahannya bernilai nol" },
                  { letter: "B", text: "Saat kembali ke titik awal (Rumah), baik jarak tempuh maupun perpindahannya sama-sama bernilai nol" },
                  { letter: "C", text: "Jarak tempuh selalu diukur lurus dari Rumah ke Stasiun, sedangkan perpindahan menghitung semua gedung" },
                  { letter: "D", text: "Perpindahan selalu lebih besar daripada jarak apabila perjalanan melewati lebih dari lima gedung" }
                ]
              }
            ]
          }
        ]
      },
      {
        title: "E. Kunci Jawaban & Pembahasan",
        blocks: [
          { type: "answerKey" }
        ]
      },
    ]
  },
  {
    id: "materials",
    number: "4",
    title: "Materi Pembelajaran",
    icon: "🪄",
    description: "Cerita sederhana untuk memahami konsep Fisika.",
    sections: [
      { title: "Pengantar — Berjalan bersama", text: "Pagi ini, kamu menemani kakak mengambil sebuah buku. Kamu berdiri dekat kursi, berjalan melewati meja, lalu berhenti di rak. Cerita sederhana ini membantu kita mengenal tiga ide: posisi, jarak, dan perpindahan.", recap: "Kita mulai dari benda dan gerak yang dekat dengan kehidupan sehari-hari." },
      { title: "Posisi — Di mana letaknya?", text: "Posisi adalah letak suatu benda dibandingkan dengan titik acuan. Titik acuan adalah benda atau tempat yang dipilih sebagai pembanding. Misalnya, botol berada di sebelah kanan kotak jika kotak menjadi titik acuan dan arah kanan disepakati oleh orang yang bercerita. Posisi bisa berubah jika titik acuannya berbeda.", example: "Cerita: letakkan kotak dan botol plastik di atas meja. Raba kotak sebagai titik acuan. Lalu jelaskan letak botol terhadap kotak dengan kata seperti di samping, di depan, atau di belakang. Minta pendamping memastikan benda aman dan tidak mudah pecah.", recap: "Posisi selalu dijelaskan terhadap titik acuan." },
      { title: "Jarak — Seberapa panjang lintasannya?", text: "Jarak adalah panjang seluruh lintasan yang ditempuh. Jarak hanya menyatakan panjang lintasan dan tidak menyatakan arah. Jika seseorang berjalan tiga langkah, lalu dua langkah lagi, total jarak dalam hitungan langkah adalah lima langkah.", example: "Cerita: bersama pendamping, berjalan perlahan di lintasan datar yang sudah diperiksa. Hitung semua langkah dari awal sampai tujuan. Jumlah langkah membantu menceritakan panjang lintasan, tetapi panjang satu langkah setiap orang bisa berbeda.", recap: "Jarak menghitung seluruh lintasan yang dilalui." },
      { title: "Perpindahan — Dari awal ke akhir", text: "Perpindahan adalah perubahan posisi dari posisi awal ke posisi akhir dan memiliki arah. Perpindahan tidak menghitung seluruh belokan atau panjang lintasan yang dilalui. Jika seseorang berjalan pergi lalu kembali ke titik awal, jarak tempuhnya ada, tetapi perpindahannya nol karena posisi awal dan akhirnya sama.", example: "Cerita: dengan pendamping, bergerak dari kursi menuju meja melalui lintasan aman. Jarak menceritakan seluruh lintasan. Perpindahan menceritakan perubahan dari kursi sebagai posisi awal ke meja sebagai posisi akhir serta arah menuju meja.", recap: "Perpindahan melihat perubahan posisi awal ke akhir beserta arahnya." },
      { title: "Rangkuman", text: "Posisi menjelaskan letak dengan titik acuan. Jarak adalah panjang seluruh lintasan dan tidak memiliki arah. Perpindahan adalah perubahan posisi awal ke posisi akhir serta memiliki arah. Pada perjalanan sehari-hari, jarak dan perpindahan dapat berbeda.", recap: "Titik acuan untuk posisi. Seluruh lintasan untuk jarak. Awal, akhir, dan arah untuk perpindahan." }
    ]
  },
  {
    id: "about",
    number: "5",
    title: "Tentang",
    icon: "💜",
    description: "Identitas, tujuan pengembangan, dan sasaran media.",
    sections: [
      { title: "Identitas media", text: "Nama media: Ruang Fisika — LKPD Digital. Bidang: Fisika. Materi: Posisi, Jarak, dan Perpindahan. Sasaran: peserta didik tunanetra total kelas X SLB Fase E.", recap: "Ruang Fisika mengutamakan informasi yang dapat didengar dan dioperasikan dengan keyboard." },
      { title: "Tujuan pengembangan", text: "Media ini dirancang untuk menyediakan pengalaman belajar yang ramah pembaca layar, menggunakan cerita dan kegiatan konkret, serta memungkinkan peserta didik mengatur audio dan menjawab menggunakan keyboard. Konten dibuat sebagai dasar yang dapat ditinjau dan disesuaikan oleh guru.", recap: "Aksesibilitas, pengalaman nyata, dan kemandirian menjadi arah pengembangan." },
      { title: "Materi dan pengembang", text: "Materi yang dibahas adalah posisi terhadap titik acuan, jarak sebagai panjang lintasan, dan perpindahan sebagai perubahan posisi beserta arah. Identitas pengembang: belum dicantumkan. Lengkapi bagian ini sesuai nama pengembang, institusi, dan tahun pengembangan sebelum media dipublikasikan.", recap: "Lengkapi identitas pengembang sebelum media dibagikan secara resmi." },
      {
        title: "Capaian dan Tujuan Pembelajaran",
        text: "Capaian Pembelajaran (CP): Menganalisis gerak 2 dimensi.",
        listTitle: "Tujuan Pembelajaran (TP)",
        orderedList: true,
        list: [
          "Peserta didik mampu menentukan posisi, jarak, dan perpindahan suatu benda pada bidang dua dimensi secara tepat.",
          "Peserta didik mampu menganalisis perbedaan antara jarak dan perpindahan dalam peristiwa gerak sehari-hari secara runtut."
        ]
      }
    ]
  },
  {
    id: "help",
    number: "6",
    title: "Bantuan dan Petunjuk",
    icon: "❔",
    description: "Cara memakai fitur, keyboard, jawaban, dan audio.",
    sections: [
      { title: "Memilih fitur", text: "Beranda adalah tempat memilih enam fitur utama. Tekan angka 1 untuk Panduan Guru, 2 untuk Panduan Siswa, 3 untuk LKPD, 4 untuk Materi Pembelajaran, 5 untuk Tentang, dan 6 untuk Bantuan. Tombol halaman sebelumnya dan Kembali ke Beranda juga tersedia.", recap: "Pilih fitur dengan tombol angka, tombol di beranda, atau perintah suara." },
      { title: "Pintasan keyboard", text: "Angka 1 sampai 6 membuka fitur yang sesuai dari halaman mana pun. Pintasan angka tidak aktif saat fokus berada di kolom isian atau pilihan jawaban agar tidak mengganggu pengguna. Esc atau tombol Kembali ke Beranda membuka beranda. Tab dan Shift+Tab berpindah fokus; Enter atau Spasi mengaktifkan tombol. Gunakan tombol panah atau Spasi untuk memilih jawaban pilihan ganda. Spasi menjeda atau melanjutkan audio saat fokus bukan pada kontrol. R mengulangi narasi dan X menghentikannya.", list: ["Navigasi tombol tetap dapat digunakan tanpa mouse dan kompatibel dengan NVDA.", "Jika pembaca layar menggunakan tombol angka sebagai pintasan, navigasi tombol, Tab, Enter, dan Spasi tetap tersedia."] },
      { title: "Perintah suara", text: "Aktifkan tombol mikrofon untuk mulai mengenali perintah berbahasa Indonesia, lalu tekan lagi untuk mematikannya. Ucapkan Buka beranda, Buka panduan guru, Buka panduan siswa, Buka LKPD, Buka materi, Buka tentang, Buka bantuan, Kembali, atau Halaman Selanjutnya. Di bagian LKPD yang bukan soal, gunakan Halaman Selanjutnya atau Halaman Sebelumnya. Pada halaman soal LKPD, ucapkan Pilih A, B, C, atau D; Ulangi soal; Baca pilihan; Soal berikutnya; Soal sebelumnya; atau Ulangi jawaban. Jika ucapan belum dikenali, status akan menampilkan ucapan yang tertangkap dan contoh perintah. Pengenalan suara memerlukan dukungan browser dan izin mikrofon; navigasi tombol dan keyboard tetap tersedia.", recap: "Pengenalan suara dapat dimatikan kapan saja; audio narasi tetap memiliki kontrol terpisah." },
      { title: "Kontrol audio dan pembaca layar", text: "Pilih Putar narasi untuk mendengar judul dan isi bagian, termasuk materi, instruksi LKPD, pertanyaan, dan pilihan jawaban. Gunakan Jeda, Lanjutkan, Ulangi, Hentikan, dan pilihan kecepatan. Pengenalan suara dan pembacaan narasi adalah fitur terpisah. Audio otomatis mati saat halaman dibuka untuk menghindari tumpang tindih dengan NVDA. Perpindahan bagian diumumkan melalui area status; kamu bisa menyalakan Bacakan bagian otomatis bila audio tidak bertabrakan.", recap: "Atur suara sesuai kebutuhan dan hentikan audio kapan saja." },
      { title: "Menjawab dan mengirim LKPD", text: "Pilih satu jawaban pada setiap soal pilihan ganda dengan tombol panah atau Spasi, atau aktifkan mikrofon dan ucapkan Pilih A, B, C, atau D. Gunakan tombol Soal berikutnya dan Soal sebelumnya di setiap soal untuk berpindah dan mengatur fokus; dari bagian pengantar, tombol Langsung ke soal pilihan ganda membuka soal pertama. Jawaban tersimpan otomatis dan dapat diganti sebelum dikirim. Setelah semua soal dijawab, kirim jawaban untuk melihat skor dan kunci jawaban. Kiriman yang sudah dikirim terkunci; tombol Coba lagi memulai percobaan baru tanpa menghapus nilai sebelumnya. Gunakan nama samaran, bukan nama lengkap atau data pribadi.", recap: "Jawaban dapat diubah sebelum dikirim; nilai dan kunci tersedia setelah pengiriman." }
    ]
  }
];

const homeView = document.querySelector("#homeView");
const featureView = document.querySelector("#featureView");
const pageContent = document.querySelector("#pageContent");
const pageTitle = document.querySelector("#pageTitle");
const pageAnnouncement = document.querySelector("#pageAnnouncement");
const audioStatus = document.querySelector("#audioStatus");
const autoRead = document.querySelector("#autoRead");
const voiceStatus = document.querySelector("#voiceStatus");
const voiceCommandToggle = document.querySelector("#voiceCommandToggle");
const savedAutoRead = localStorage.getItem("ruang-fisika-auto-read") === "true";
autoRead.checked = savedAutoRead;

let activeFeature = null;
let sectionIndex = 0;
let instructionIndex = 0;
let lastNarration = "";
let speechRate = 1;
let htmlAudio = null;
let audioObjectUrl = null;
let audioRequest = null;
let audioGeneration = 0;
let pausedBeforeStart = false;
let announcementTimer = null;
let activeAudioMode = null;
let browserUtterance = null;
let isAudioPaused = false;
let activeQuestionNumber = null;
let applyingVoiceAnswer = false;
let speechRecognition = null;
let voiceListening = false;
let recognitionPausedForSpeech = false;
let voiceSpeechPending = false;
let recognitionRestartTimer = null;
let navigationHistory = [];

const featureById = (id) => features.find((feature) => feature.id === id);
const featureGrid = document.querySelector("#featureGrid");

function renderHome() {
  featureGrid.replaceChildren();
  for (const feature of features) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "feature-card";
    card.dataset.feature = feature.id;
    card.setAttribute("aria-label", `${feature.title}. ${feature.description} Tekan angka ${feature.number} untuk membuka.`);
    card.setAttribute("aria-keyshortcuts", feature.number);
    card.innerHTML = `<span class="feature-icon" aria-hidden="true">${feature.icon}</span><span class="feature-name">${feature.title}</span><span class="feature-description">${feature.description}</span>`;
    featureGrid.append(card);
  }
}

function setAnnouncement(message) {
  pageAnnouncement.textContent = "";
  window.clearTimeout(announcementTimer);
  announcementTimer = window.setTimeout(() => { pageAnnouncement.textContent = message; }, 30);
}

function startRecognition() {
  if (!speechRecognition || !voiceListening || recognitionPausedForSpeech) return;
  try {
    speechRecognition.start();
  } catch (error) {
    if (error.name !== "InvalidStateError") {
      voiceListening = false;
      updateVoiceButton();
      voiceStatus.textContent = `Pengenalan suara tidak dapat dimulai: ${error.message}. Gunakan navigasi keyboard sebagai alternatif.`;
    }
  }
}

function scheduleRecognitionRestart() {
  window.clearTimeout(recognitionRestartTimer);
  recognitionRestartTimer = window.setTimeout(startRecognition, 300);
}

function finishVoiceFeedback(force = false) {
  if (!voiceSpeechPending && !force) return;
  voiceSpeechPending = false;
  audioStatus.setAttribute("aria-live", "polite");
  recognitionPausedForSpeech = false;
  if (voiceListening) scheduleRecognitionRestart();
}

function stopAudio(announce = false) {
  const resumeRecognition = voiceSpeechPending;
  voiceSpeechPending = false;
  audioGeneration += 1;
  pausedBeforeStart = false;
  isAudioPaused = false;
  activeAudioMode = null;
  browserUtterance = null;
  if (audioRequest) {
    audioRequest.abort();
    audioRequest = null;
  }
  if (htmlAudio) {
    htmlAudio.pause();
    htmlAudio.currentTime = 0;
    htmlAudio = null;
  }
  if (audioObjectUrl) {
    URL.revokeObjectURL(audioObjectUrl);
    audioObjectUrl = null;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (resumeRecognition) finishVoiceFeedback(true);
  if (announce) audioStatus.textContent = "Audio dihentikan.";
}

function updateNavigationButtons() {
  document.querySelector("#headerHome").hidden = !activeFeature;
  document.querySelector("#previousPageButton").hidden = navigationHistory.length === 0;
}

function goHome({ announce = true, focus = true, recordHistory = true } = {}) {
  if (recordHistory && activeFeature) {
    navigationHistory.push({ featureId: activeFeature.id, sectionIndex });
  }
  stopAudio();
  activeFeature = null;
  sectionIndex = 0;
  homeView.hidden = false;
  featureView.hidden = true;
  updateNavigationButtons();
  if (focus) document.querySelector("#homeTitle").focus();
  if (announce) setAnnouncement("Beranda. Enam fitur utama tersedia.");
}

function openFeature(featureId, requestedIndex = 0, {
  announce = true,
  focusHeading = true,
  allowAutoRead = true,
  recordHistory = true
} = {}) {
  const feature = featureById(featureId);
  if (!feature) return;
  const alreadyCurrent = activeFeature?.id === featureId && sectionIndex === requestedIndex;
  if (recordHistory && !alreadyCurrent) {
    navigationHistory.push(activeFeature ? { featureId: activeFeature.id, sectionIndex } : null);
  }
  stopAudio();
  activeFeature = feature;
  sectionIndex = Math.max(0, Math.min(requestedIndex, feature.sections.length - 1));
  instructionIndex = 0;
  homeView.hidden = true;
  featureView.hidden = false;
  updateNavigationButtons();
  renderSection(focusHeading, announce, allowAutoRead);
}

function changeSection(nextIndex, { announce = true, focusHeading = true, allowAutoRead = true } = {}) {
  if (!activeFeature || nextIndex < 0 || nextIndex >= activeFeature.sections.length) return;
  stopAudio();
  sectionIndex = nextIndex;
  instructionIndex = 0;
  renderSection(focusHeading, announce, allowAutoRead);
}

function goToPreviousPage({ announce = true, focusHeading = true, allowAutoRead = true } = {}) {
  if (navigationHistory.length === 0) return;
  const previous = navigationHistory.pop();
  if (!previous) {
    goHome({ announce, focus: focusHeading, recordHistory: false });
    return;
  }
  openFeature(previous.featureId, previous.sectionIndex, {
    recordHistory: false,
    announce,
    focusHeading,
    allowAutoRead
  });
}

function addTextBlock(title, text, className = "content-block") {
  const block = document.createElement("section");
  block.className = className;
  const heading = document.createElement("h2");
  heading.textContent = title;
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  block.append(heading, paragraph);
  return block;
}

function getWorksheetQuestions() {
  const worksheet = featureById("worksheet");
  return worksheet.sections.flatMap((section) => section.blocks || [])
    .filter((block) => block.type === "questions")
    .flatMap((block) => block.items);
}

function getQuestionsInCurrentSection() {
  if (activeFeature?.id !== "worksheet") return [];
  return (activeFeature.sections[sectionIndex].blocks || [])
    .filter((block) => block.type === "questions")
    .flatMap((block) => block.items);
}

function findQuestionSectionIndex(questionNumber) {
  return featureById("worksheet").sections.findIndex((section) =>
    (section.blocks || []).some((block) =>
      block.type === "questions" && block.items.some((question) => question.number === questionNumber)));
}

function getActiveWorksheetQuestion() {
  const questions = getQuestionsInCurrentSection();
  return questions.find((question) => question.number === activeQuestionNumber) || questions[0] || null;
}

function getQuestionSpeechText(question, includeOptions = false) {
  const prompt = `Soal ${question.number}. ${question.prompt}`;
  if (!includeOptions) return prompt;
  return `${prompt} ${question.options.map((option) => `Pilihan ${option.letter}: ${option.text}`).join(". ")}`;
}

function resetWorksheetAttempt() {
  for (const question of getWorksheetQuestions()) {
    localStorage.removeItem(`ruang-fisika-lkpd-answer-${question.number}`);
  }
  localStorage.removeItem("ruang-fisika-lkpd-submitted");
  localStorage.removeItem("ruang-fisika-lkpd-submission");
  const firstQuestionSection = activeFeature.sections.findIndex((section) =>
    (section.blocks || []).some((block) => block.type === "questions"));
  if (firstQuestionSection >= 0) changeSection(firstQuestionSection);
}

function getWorksheetBlockNarration(block) {
  if (block.type === "paragraph" || block.type === "heading" || block.type === "download") return block.text;
  if (block.type === "list") return block.items.join(". ");
  if (block.type === "table") {
    return [block.caption, block.headers.join(". "), ...block.rows.map((row) => row.join(". "))].filter(Boolean).join(". ");
  }
  if (block.type === "questions") {
    return block.items.map((question) => `Soal ${question.number}. ${question.prompt} ${question.options.map((option) => `Pilihan ${option.letter}: ${option.text}`).join(". ")}`).join(". ");
  }
  if (block.type === "answerKey") return "Kunci jawaban dan pembahasan tersedia setelah jawaban dikirim.";
  return "";
}

function renderWorksheetTable(block, container) {
  const region = document.createElement("div");
  region.className = "table-wrap";
  region.tabIndex = 0;
  region.setAttribute("role", "region");
  region.setAttribute("aria-label", `Tabel: ${block.caption}`);
  const table = document.createElement("table");
  const caption = document.createElement("caption");
  caption.textContent = block.caption;
  const head = document.createElement("thead");
  const headerRow = document.createElement("tr");
  for (const headerText of block.headers) {
    const header = document.createElement("th");
    header.scope = "col";
    header.textContent = headerText;
    headerRow.append(header);
  }
  head.append(headerRow);
  const body = document.createElement("tbody");
  for (const row of block.rows) {
    const tableRow = document.createElement("tr");
    row.forEach((value, index) => {
      const cell = document.createElement(block.rowHeader && index === 0 ? "th" : "td");
      if (block.rowHeader && index === 0) cell.scope = "row";
      cell.textContent = value;
      tableRow.append(cell);
    });
    body.append(tableRow);
  }
  table.append(caption, head, body);
  region.append(table);
  container.append(region);
}

function renderWorksheetQuestions(block, container) {
  const questionGroup = document.createElement("section");
  questionGroup.className = "worksheet-questions";
  const savingNote = document.createElement("p");
  savingNote.className = "worksheet-saving-note";
  savingNote.textContent = "Pilih satu jawaban pada setiap soal. Setelah dikirim, jawaban percobaan ini dikunci. Gunakan tombol Coba lagi untuk memulai percobaan baru.";
  const readQuestionButton = document.createElement("button");
  readQuestionButton.type = "button";
  readQuestionButton.className = "button button-secondary";
  readQuestionButton.textContent = "▶ Dengarkan soal yang aktif";
  readQuestionButton.setAttribute("aria-label", "Bacakan pertanyaan dan pilihan jawaban untuk soal yang aktif");
  readQuestionButton.addEventListener("click", () => {
    const question = getActiveWorksheetQuestion();
    if (question) playNarration(getQuestionSpeechText(question, true));
  });
  const status = document.createElement("p");
  status.className = "worksheet-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  questionGroup.append(savingNote, readQuestionButton);
  const allQuestions = getWorksheetQuestions();
  for (const question of block.items) {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "worksheet-question";
    fieldset.dataset.questionNumber = String(question.number);
    fieldset.tabIndex = -1;
    const legend = document.createElement("legend");
    legend.textContent = `${question.number}. ${question.prompt}`;
    fieldset.append(legend);
    for (const option of question.options) {
      const optionLabel = document.createElement("label");
      optionLabel.className = "worksheet-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `worksheet-answer-${question.number}`;
      input.value = option.letter;
      input.disabled = localStorage.getItem("ruang-fisika-lkpd-submitted") === "true";
      input.checked = localStorage.getItem(`ruang-fisika-lkpd-answer-${question.number}`) === option.letter;
      input.addEventListener("focus", () => {
        activeQuestionNumber = question.number;
      });
      const answerText = document.createElement("span");
      answerText.textContent = `${option.letter}. ${option.text}`;
      input.addEventListener("change", () => {
        activeQuestionNumber = question.number;
        localStorage.setItem(`ruang-fisika-lkpd-answer-${question.number}`, option.letter);
        localStorage.removeItem("ruang-fisika-lkpd-submitted");
        localStorage.removeItem("ruang-fisika-lkpd-submission");
        if (typeof resultPanel !== "undefined") resultPanel.hidden = true;
        if (typeof submitButton !== "undefined") {
          submitButton.disabled = false;
          submitButton.textContent = "Kirim jawaban dan lihat skor";
        }
        if (!applyingVoiceAnswer) status.textContent = `Jawaban nomor ${question.number} tersimpan otomatis di perangkat ini.`;
      });
      optionLabel.append(input, answerText);
      fieldset.append(optionLabel);
    }
    const questionIndex = allQuestions.findIndex((item) => item.number === question.number);
    const questionNavigation = document.createElement("div");
    questionNavigation.className = "worksheet-question-navigation";
    const previousQuestion = document.createElement("button");
    previousQuestion.type = "button";
    previousQuestion.className = "button button-secondary";
    previousQuestion.textContent = "← Soal sebelumnya";
    previousQuestion.disabled = questionIndex <= 0;
    previousQuestion.addEventListener("click", () => {
      if (questionIndex > 0) moveToWorksheetQuestion(allQuestions[questionIndex - 1]);
    });
    const nextQuestion = document.createElement("button");
    nextQuestion.type = "button";
    nextQuestion.className = "button button-primary";
    nextQuestion.textContent = "Soal berikutnya →";
    nextQuestion.disabled = questionIndex < 0 || questionIndex >= allQuestions.length - 1;
    nextQuestion.addEventListener("click", () => {
      if (questionIndex >= 0 && questionIndex < allQuestions.length - 1) {
        moveToWorksheetQuestion(allQuestions[questionIndex + 1]);
      }
    });
    questionNavigation.append(previousQuestion, nextQuestion);
    fieldset.append(questionNavigation);
    questionGroup.append(fieldset);
  }
  const submitGroup = document.createElement("div");
  submitGroup.className = "worksheet-submit";
  const nameLabel = document.createElement("label");
  nameLabel.htmlFor = "worksheet-nickname";
  nameLabel.textContent = "Nama samaran untuk papan skor";
  const nameInput = document.createElement("input");
  nameInput.id = "worksheet-nickname";
  nameInput.type = "text";
  nameInput.maxLength = 24;
  nameInput.required = true;
  nameInput.autocomplete = "nickname";
  nameInput.setAttribute("aria-describedby", "worksheet-nickname-note");
  nameInput.value = localStorage.getItem("ruang-fisika-lkpd-nickname") || "";
  nameInput.disabled = localStorage.getItem("ruang-fisika-lkpd-nickname-locked") === "true"
    || localStorage.getItem("ruang-fisika-lkpd-submitted") === "true";
  nameInput.addEventListener("input", () => {
    localStorage.setItem("ruang-fisika-lkpd-nickname", nameInput.value.trim());
  });
  const nameNote = document.createElement("p");
  nameNote.id = "worksheet-nickname-note";
  nameNote.className = "worksheet-saving-note";
  nameNote.textContent = "Gunakan nama samaran, bukan nama lengkap atau data pribadi. Nama ini akan terlihat di papan skor.";
  const submitButton = document.createElement("button");
  submitButton.type = "button";
  submitButton.className = "button button-primary";
  submitButton.textContent = "Kirim jawaban dan lihat skor";
  submitButton.addEventListener("click", async () => {
    const questions = getWorksheetQuestions();
    const answers = questions.map((question) =>
      localStorage.getItem(`ruang-fisika-lkpd-answer-${question.number}`));
    if (answers.some((answer) => answer === null)) {
      const unanswered = answers.filter((answer) => answer === null).length;
      status.textContent = `Masih ada ${unanswered} soal yang belum dijawab. Lengkapi semua jawaban sebelum mengirim.`;
      submitButton.focus();
      return;
    }
    if (!nameInput.value.trim()) {
      status.textContent = "Masukkan nama samaran sebelum mengirim jawaban.";
      nameInput.focus();
      return;
    }
    submitButton.disabled = true;
    submitButton.textContent = "Mengirim jawaban...";
    status.textContent = "Jawaban sedang dikirim.";
    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nickname: nameInput.value.trim(),
          answers
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Jawaban belum dapat dikirim.");
      localStorage.setItem("ruang-fisika-lkpd-submitted", "true");
      localStorage.setItem("ruang-fisika-lkpd-submission", JSON.stringify(result));
      localStorage.setItem("ruang-fisika-lkpd-nickname-locked", "true");
      status.textContent = `Jawaban berhasil dikirim. Nilai Pengetahuan: ${result.knowledgeScore}%. Jawaban benar ${result.correctCount} dari ${result.questionCount}.`;
      submitButton.textContent = "Jawaban berhasil dikirim";
      questionGroup.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.disabled = true;
      });
      resultPanel.hidden = false;
      scoreValue.textContent = `${result.knowledgeScore}%`;
      scoreDetail.textContent = `${result.correctCount} jawaban benar dari ${result.questionCount} soal`;
      nameInput.disabled = true;
      resultPanel.focus();
    } catch (error) {
      submitButton.disabled = false;
      submitButton.textContent = "Kirim jawaban dan lihat skor";
      status.textContent = error.message || "Jawaban belum dapat dikirim. Periksa koneksi ke server lokal.";
    }
  });
  const resultPanel = document.createElement("section");
  resultPanel.className = "worksheet-result";
  resultPanel.tabIndex = -1;
  resultPanel.hidden = true;
  const resultHeading = document.createElement("h2");
  resultHeading.textContent = "Skor Jawaban";
  const scoreValue = document.createElement("p");
  scoreValue.className = "worksheet-score";
  const scoreDetail = document.createElement("p");
  const keyButton = document.createElement("button");
  keyButton.type = "button";
  keyButton.className = "button button-secondary";
  keyButton.textContent = "Lihat kunci jawaban yang benar";
  keyButton.addEventListener("click", () => {
    const keyIndex = activeFeature.sections.findIndex((section) => section.title.startsWith("E. Kunci Jawaban"));
    if (keyIndex >= 0) changeSection(keyIndex);
  });
  const leaderboardButton = document.createElement("button");
  leaderboardButton.type = "button";
  leaderboardButton.className = "button button-secondary";
  leaderboardButton.textContent = "Lihat papan skor kelas";
  const leaderboardPanel = document.createElement("section");
  leaderboardPanel.className = "worksheet-leaderboard";
  leaderboardPanel.hidden = true;
  leaderboardPanel.setAttribute("aria-live", "polite");
  leaderboardButton.addEventListener("click", async () => {
    leaderboardButton.disabled = true;
    leaderboardPanel.hidden = false;
    leaderboardPanel.replaceChildren();
    const loading = document.createElement("p");
    loading.textContent = "Memuat papan skor...";
    leaderboardPanel.append(loading);
    try {
      const response = await fetch("/api/leaderboard");
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Papan skor belum dapat dimuat.");
      leaderboardPanel.replaceChildren();
      if (result.leaderboard.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "Belum ada hasil yang dikirim.";
        leaderboardPanel.append(empty);
      } else {
        renderWorksheetTable({
          caption: "Papan skor terbaik",
          headers: ["Peringkat", "Nama samaran", "Skor terbaik", "Percobaan"],
          rows: result.leaderboard.map((entry) => [
            String(entry.rank),
            entry.nickname,
            `${entry.bestScore}%`,
            String(entry.attempts)
          ])
        }, leaderboardPanel);
      }
    } catch (error) {
      leaderboardPanel.replaceChildren();
      const failure = document.createElement("p");
      failure.textContent = error.message || "Papan skor belum dapat dimuat.";
      leaderboardPanel.append(failure);
    } finally {
      leaderboardButton.disabled = false;
    }
  });
  const retryButton = document.createElement("button");
  retryButton.type = "button";
  retryButton.className = "button button-primary";
  retryButton.textContent = "Coba lagi";
  retryButton.addEventListener("click", resetWorksheetAttempt);
  resultPanel.append(resultHeading, scoreValue, scoreDetail, keyButton, leaderboardButton, leaderboardPanel, retryButton);
  const savedSubmission = localStorage.getItem("ruang-fisika-lkpd-submission");
  if (savedSubmission && localStorage.getItem("ruang-fisika-lkpd-submitted") === "true") {
    try {
      const result = JSON.parse(savedSubmission);
      resultPanel.hidden = false;
      scoreValue.textContent = `${result.knowledgeScore}%`;
      scoreDetail.textContent = `${result.correctCount} jawaban benar dari ${result.questionCount} soal`;
      submitButton.textContent = "Jawaban berhasil dikirim";
      submitButton.disabled = true;
      nameInput.disabled = true;
    } catch {
      localStorage.removeItem("ruang-fisika-lkpd-submission");
    }
  }
  submitGroup.append(nameLabel, nameInput, nameNote, submitButton);
  questionGroup.append(status, submitGroup, resultPanel);
  container.append(questionGroup);
}

function renderWorksheetAnswerKey(container) {
  const submitted = localStorage.getItem("ruang-fisika-lkpd-submitted") === "true";
  const savedSubmission = localStorage.getItem("ruang-fisika-lkpd-submission");
  let submission;
  if (submitted && savedSubmission) {
    try {
      submission = JSON.parse(savedSubmission);
    } catch (error) {
      console.error("Hasil penilaian tersimpan tidak dapat dibaca:", error);
    }
  }
  if (!submitted || !submission || !Array.isArray(submission.answerKey) || submission.answerKey.length !== 10) {
    const locked = document.createElement("section");
    locked.className = "worksheet-result";
    const heading = document.createElement("h2");
    heading.textContent = submitted ? "Kunci Jawaban Tidak Tersedia" : "Kunci Jawaban Terkunci";
    const text = document.createElement("p");
    text.textContent = submitted
      ? "Hasil penilaian tidak tersimpan dengan lengkap. Kirim ulang jawaban untuk menampilkan skor dan kunci jawaban."
      : "Selesaikan semua soal dan kirim jawaban terlebih dahulu. Kunci jawaban akan terbuka setelah skor ditampilkan.";
    locked.append(heading, text);
    container.append(locked);
    return;
  }
  renderWorksheetTable({
    type: "table",
    caption: "Kunci jawaban dan pembahasan singkat",
    headers: ["No.", "Kunci", "Pembahasan"],
    rowHeader: true,
    rows: submission.answerKey.map((item) => [String(item.number), item.key, item.explanation])
  }, container);
}

function renderWorksheetBlocks(blocks, container) {
  for (const block of blocks) {
    if (block.type === "paragraph") {
      const paragraph = document.createElement("p");
      paragraph.className = "page-copy worksheet-paragraph";
      paragraph.textContent = block.text;
      container.append(paragraph);
    } else if (block.type === "heading") {
      const heading = document.createElement("h2");
      heading.textContent = block.text;
      container.append(heading);
    } else if (block.type === "download") {
      const download = document.createElement("a");
      download.className = "button button-secondary worksheet-download";
      download.href = block.href;
      download.download = "LKPD.pdf";
      download.textContent = block.text;
      container.append(download);
    } else if (block.type === "list") {
      const list = document.createElement(block.ordered ? "ol" : "ul");
      list.className = "worksheet-list";
      for (const value of block.items) {
        const item = document.createElement("li");
        item.textContent = value;
        list.append(item);
      }
      container.append(list);
    } else if (block.type === "table") {
      renderWorksheetTable(block, container);
    } else if (block.type === "questions") {
      renderWorksheetQuestions(block, container);
    } else if (block.type === "answerKey") {
      renderWorksheetAnswerKey(container);
    }
  }
}

function getNarration() {
  if (!activeFeature) return "Halo, teman Fisika! Selamat datang di Ruang Fisika. Di sini kita belajar posisi, jarak, dan perpindahan lewat cerita, suara, dan pengalaman nyata.";
  const section = activeFeature.sections[sectionIndex];
  if (section.blocks) return `${activeFeature.title}. ${section.title}. ${section.blocks.map(getWorksheetBlockNarration).filter(Boolean).join(". ")}`;
  if (section.activity) {
    const activity = section.activity;
    const instruction = activity.instructions[instructionIndex];
    return `${activeFeature.title}. ${section.title}. ${section.text} Tujuan kegiatan: ${activity.objective} Alat dan bahan: ${activity.materials} Langkah ${instructionIndex + 1}: ${instruction}${instructionIndex === activity.instructions.length - 1 ? ` Pertanyaan: ${activity.question}` : ""}`;
  }
  const groups = section.groups ? section.groups.map((group) => `${group.title}. ${group.list.join(". ")}`).join(". ") : "";
  const parts = [activeFeature.title, section.title, section.text, section.example ? `Contoh: ${section.example}` : "", section.list ? section.list.join(". ") : "", groups, section.recap ? `Rangkuman: ${section.recap}` : ""];
  return parts.filter(Boolean).join(". ");
}

function renderActivity(section, container) {
  const activity = section.activity;
  const card = document.createElement("section");
  card.className = "activity-card";
  card.setAttribute("aria-labelledby", "activityHeading");
  const heading = document.createElement("h2");
  heading.id = "activityHeading";
  heading.textContent = "Kegiatan konkret";
  const objective = document.createElement("p");
  objective.innerHTML = `<strong>Tujuan:</strong> ${activity.objective}`;
  const materials = document.createElement("p");
  materials.innerHTML = `<strong>Alat dan bahan:</strong> ${activity.materials}`;
  const instruction = document.createElement("p");
  instruction.className = "activity-instruction";
  instruction.setAttribute("aria-live", "polite");
  instruction.textContent = `Langkah ${instructionIndex + 1} dari ${activity.instructions.length}. ${activity.instructions[instructionIndex]}`;
  const actions = document.createElement("div");
  actions.className = "activity-actions";
  if (instructionIndex < activity.instructions.length - 1) {
    const nextInstruction = document.createElement("button");
    nextInstruction.type = "button";
    nextInstruction.className = "button button-primary";
    nextInstruction.textContent = "Langkah berikutnya";
    nextInstruction.addEventListener("click", () => {
      stopAudio();
      instructionIndex += 1;
      renderSection(false);
      pageContent.querySelector(".activity-actions .button-primary")?.focus();
      setAnnouncement(`Langkah ${instructionIndex + 1} dari ${activity.instructions.length}. ${activity.instructions[instructionIndex]}`);
    });
    actions.append(nextInstruction);
  }
  card.append(heading, objective, materials, instruction, actions);

  if (instructionIndex === activity.instructions.length - 1) {
    const question = document.createElement("h3");
    question.textContent = "Pertanyaan refleksi";
    const questionText = document.createElement("p");
    questionText.textContent = activity.question;
    const answerId = `answer-${activeFeature.id}-${sectionIndex}`;
    const label = document.createElement("label");
    label.htmlFor = answerId;
    label.textContent = "Tulis jawabanmu";
    const textarea = document.createElement("textarea");
    textarea.id = answerId;
    textarea.className = "text-field";
    textarea.name = "answer";
    textarea.autocomplete = "off";
    textarea.value = localStorage.getItem(answerId) || "";
    const save = document.createElement("button");
    save.type = "button";
    save.className = "button button-primary";
    save.textContent = "Simpan jawaban";
    const feedback = document.createElement("p");
    feedback.className = "feedback";
    feedback.id = "answerFeedback";
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.hidden = true;
    const hearFeedback = document.createElement("button");
    hearFeedback.type = "button";
    hearFeedback.className = "button button-secondary";
    hearFeedback.textContent = "▶ Dengarkan umpan balik";
    hearFeedback.hidden = true;
    hearFeedback.addEventListener("click", () => playNarration(feedback.textContent));
    save.addEventListener("click", () => {
      const answer = textarea.value.trim();
      if (!answer) {
        feedback.textContent = "Kolom jawaban masih kosong. Kamu boleh berpikir lagi, lalu isi atau diskusikan jawabanmu dengan pendamping.";
      } else {
        localStorage.setItem(answerId, answer);
        feedback.textContent = "Jawaban tersimpan di perangkat ini. Terima kasih sudah mencoba. Diskusikan jawabanmu dengan guru atau pendamping; belum ada penilaian otomatis.";
      }
      feedback.hidden = false;
      hearFeedback.hidden = false;
      setAnnouncement(feedback.textContent);
    });
    card.append(question, questionText, label, textarea, save, feedback, hearFeedback);
  }
  container.append(card);
}

function renderSection(focusHeading, announce = true, allowAutoRead = true) {
  if (!activeFeature) return;
  const section = activeFeature.sections[sectionIndex];
  const sectionQuestions = getQuestionsInCurrentSection();
  activeQuestionNumber = sectionQuestions[0]?.number ?? null;
  document.querySelector("#featureLabel").textContent = activeFeature.title;
  pageTitle.textContent = section.title;
  document.querySelector("#sectionProgress").textContent = `Bagian ${sectionIndex + 1} dari ${activeFeature.sections.length}`;
  const progress = document.querySelector("#progressTrack");
  progress.setAttribute("aria-valuemax", String(activeFeature.sections.length));
  progress.setAttribute("aria-valuenow", String(sectionIndex + 1));
  document.querySelector("#progressFill").style.width = `${((sectionIndex + 1) / activeFeature.sections.length) * 100}%`;
  document.querySelector("#previousButton").disabled = sectionIndex === 0;
  document.querySelector("#nextButton").disabled = sectionIndex === activeFeature.sections.length - 1;
  pageContent.replaceChildren();

  if (section.blocks) {
    if (activeFeature.id === "worksheet" && getQuestionsInCurrentSection().length === 0) {
      const firstQuestion = getWorksheetQuestions()[0];
      const firstQuestionSection = firstQuestion ? findQuestionSectionIndex(firstQuestion.number) : -1;
      if (firstQuestion && sectionIndex < firstQuestionSection) {
        const startQuestions = document.createElement("button");
        startQuestions.type = "button";
        startQuestions.className = "button button-primary worksheet-start";
        startQuestions.textContent = "Langsung ke soal pilihan ganda";
        startQuestions.addEventListener("click", () => moveToWorksheetQuestion(firstQuestion));
        pageContent.append(startQuestions);
      }
    }
    renderWorksheetBlocks(section.blocks, pageContent);
  } else {
    if (section.text) {
      const introduction = document.createElement("p");
      introduction.className = "page-copy";
      introduction.textContent = section.text;
      pageContent.append(introduction);
    }
    if (section.example) pageContent.append(addTextBlock("Contoh sehari-hari", section.example));
    if (section.list) {
      const listBlock = document.createElement("section");
      listBlock.className = "content-block";
      const heading = document.createElement("h2");
      heading.textContent = section.listTitle || "Hal yang perlu diingat";
      const list = document.createElement(section.orderedList ? "ol" : "ul");
      for (const item of section.list) {
        const entry = document.createElement("li");
        entry.textContent = item;
        list.append(entry);
      }
      listBlock.append(heading, list);
      pageContent.append(listBlock);
    }
    if (section.groups) {
      const groupsBlock = document.createElement("section");
      groupsBlock.className = "content-block";
      for (const group of section.groups) {
        const groupHeading = document.createElement("h2");
        groupHeading.textContent = group.title;
        const list = document.createElement("ul");
        for (const item of group.list) {
          const entry = document.createElement("li");
          entry.textContent = item;
          list.append(entry);
        }
        groupsBlock.append(groupHeading, list);
      }
      pageContent.append(groupsBlock);
    }
    if (section.activity) renderActivity(section, pageContent);
    if (section.recap) pageContent.append(addTextBlock("Ingat kembali", section.recap));
  }

  if (announce) setAnnouncement(`${activeFeature.title}. Bagian ${sectionIndex + 1} dari ${activeFeature.sections.length}.`);
  if (focusHeading) pageTitle.focus();
  if (allowAutoRead && autoRead.checked) playNarration(getNarration());
}

function speakWithBrowser(text, generation) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    audioStatus.textContent = "Audio belum tersedia. Peramban ini tidak menyediakan suara dan layanan audio belum terhubung.";
    setAnnouncement(audioStatus.textContent);
    finishVoiceFeedback();
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  browserUtterance = utterance;
  activeAudioMode = "browser";
  isAudioPaused = false;
  utterance.lang = "id-ID";
  utterance.rate = speechRate;
  const voices = window.speechSynthesis.getVoices();
  const savedVoice = localStorage.getItem("ruang-fisika-voice");
  const voice = voices.find((candidate) => candidate.name === savedVoice)
    || voices.find((candidate) => candidate.lang.toLowerCase().startsWith("id") && /female|wanita|gadis|perempuan/i.test(candidate.name))
    || voices.find((candidate) => candidate.lang.toLowerCase().startsWith("id"));
  if (voice) {
    utterance.voice = voice;
    localStorage.setItem("ruang-fisika-voice", voice.name);
  }
  utterance.onstart = () => {
    if (generation === audioGeneration) audioStatus.textContent = "Sedang membacakan dengan suara bahasa Indonesia dari perangkat.";
  };
  utterance.onend = () => {
    if (generation === audioGeneration) {
      isAudioPaused = false;
      activeAudioMode = null;
      browserUtterance = null;
      audioStatus.textContent = "Narasi selesai. Kamu bisa mengulanginya kapan saja.";
      finishVoiceFeedback();
    }
  };
  utterance.onerror = (event) => {
    if (generation !== audioGeneration || event.error === "canceled" || event.error === "interrupted") return;
    audioStatus.textContent = `Narasi perangkat tidak dapat diputar (${event.error}). Periksa pengaturan suara peramban.`;
    finishVoiceFeedback();
  };
  window.speechSynthesis.speak(utterance);
  if (pausedBeforeStart) {
    window.speechSynthesis.pause();
    isAudioPaused = true;
    audioStatus.textContent = "Audio dijeda.";
  }
}

async function playNarration(text = getNarration()) {
  stopAudio();
  if (voiceListening) {
    recognitionPausedForSpeech = true;
    window.clearTimeout(recognitionRestartTimer);
    try {
      speechRecognition?.stop();
    } catch (error) {
      if (error.name !== "InvalidStateError") {
        voiceStatus.textContent = `Mikrofon tidak dapat dijeda sementara: ${error.message}.`;
      }
    }
    voiceSpeechPending = true;
    audioStatus.setAttribute("aria-live", "off");
  }
  pausedBeforeStart = false;
  lastNarration = text;
  const generation = audioGeneration;
  audioStatus.textContent = "Mencoba layanan narasi server. Jika belum tersedia, suara bahasa Indonesia perangkat akan digunakan.";
  const controller = new AbortController();
  audioRequest = controller;
  try {
    const response = await fetch("/api/audio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, speed: speechRate }),
      signal: controller.signal
    });
    if (generation !== audioGeneration) return;
    if (response.ok && response.headers.get("content-type")?.includes("audio/")) {
      const blob = await response.blob();
      if (generation !== audioGeneration) return;
      audioObjectUrl = URL.createObjectURL(blob);
      htmlAudio = new Audio(audioObjectUrl);
      activeAudioMode = "html";
      isAudioPaused = false;
      htmlAudio.playbackRate = speechRate;
      htmlAudio.onended = () => {
        if (generation === audioGeneration) {
          isAudioPaused = false;
          activeAudioMode = null;
          audioStatus.textContent = "Narasi selesai. Kamu bisa mengulanginya kapan saja.";
          finishVoiceFeedback();
        }
      };
      htmlAudio.onerror = () => {
        if (generation === audioGeneration) {
          audioStatus.textContent = "Audio dari server tidak dapat diputar. Coba ulangi atau gunakan suara perangkat.";
          finishVoiceFeedback();
        }
      };
      audioStatus.textContent = "Memutar narasi dari ElevenLabs.";
      await htmlAudio.play();
      if (pausedBeforeStart) {
        htmlAudio.pause();
        isAudioPaused = true;
        audioStatus.textContent = "Audio dijeda.";
      }
      audioRequest = null;
      return;
    }
    if (response.status !== 503 && response.status !== 404) {
      const result = await response.json().catch(() => ({}));
      audioStatus.textContent = result.error || `Layanan audio server merespons ${response.status}; mencoba suara perangkat.`;
    }
  } catch (error) {
    if (error.name === "AbortError" || generation !== audioGeneration) return;
  }
  if (generation !== audioGeneration) return;
  audioRequest = null;
  const hasServer = location.protocol !== "file:";
  audioStatus.textContent = hasServer
    ? "ElevenLabs belum dikonfigurasi atau tidak merespons; menggunakan suara bahasa Indonesia dari perangkat."
    : "Buka aplikasi melalui server lokal untuk memakai ElevenLabs; saat ini mencoba suara perangkat.";
  speakWithBrowser(text, generation);
}

function pauseAudio() {
  if (audioRequest && !htmlAudio) {
    pausedBeforeStart = true;
    isAudioPaused = true;
    audioStatus.textContent = "Audio akan dijeda saat narasi siap.";
    return;
  }
  if (activeAudioMode === "html" && htmlAudio) {
    htmlAudio.pause();
  } else if (activeAudioMode === "browser" && "speechSynthesis" in window) {
    if (!isAudioPaused) window.speechSynthesis.pause();
  } else {
    audioStatus.textContent = "Tidak ada audio yang sedang diputar.";
    return;
  }
  isAudioPaused = true;
  audioStatus.textContent = "Audio dijeda.";
}

function resumeAudio() {
  if (audioRequest && !htmlAudio) {
    pausedBeforeStart = false;
    isAudioPaused = false;
    audioStatus.textContent = "Audio akan dilanjutkan saat narasi siap.";
    return;
  }
  if (activeAudioMode === "html" && htmlAudio) {
    if (!isAudioPaused && !htmlAudio.paused) {
      audioStatus.textContent = "Tidak ada audio yang dijeda.";
      return;
    }
    htmlAudio.play().then(() => {
      isAudioPaused = false;
      audioStatus.textContent = "Audio dilanjutkan.";
    }).catch(() => {
      audioStatus.textContent = "Audio tidak dapat dilanjutkan. Tekan Putar narasi untuk mencoba lagi.";
    });
    return;
  }
  if (activeAudioMode === "browser" && "speechSynthesis" in window) {
    if (!isAudioPaused) {
      audioStatus.textContent = "Tidak ada audio yang dijeda.";
      return;
    }
    window.speechSynthesis.resume();
    isAudioPaused = false;
    audioStatus.textContent = "Audio dilanjutkan.";
    return;
  }
  audioStatus.textContent = "Tidak ada audio yang dijeda. Tekan Putar narasi untuk memulai.";
}

function replayAudio() {
  if (lastNarration) playNarration(lastNarration);
  else playNarration();
}

function normalizeVoiceCommand(transcript) {
  return transcript.toLocaleLowerCase("id-ID")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveVoiceCommand(transcript) {
  const command = normalizeVoiceCommand(transcript);
  const phrases = [
    ["buka beranda", ["buka beranda", "kembali ke beranda", "ke beranda", "halaman utama", "menu utama"]],
    ["buka panduan guru", ["buka panduan guru", "panduan guru"]],
    ["buka panduan siswa", ["buka panduan siswa", "panduan siswa"]],
    ["buka lkpd", ["buka lkpd", "buka l k p d", "ke lkpd", "lkpd"]],
    ["buka materi", ["buka materi pembelajaran", "buka materi", "materi pembelajaran"]],
    ["buka tentang", ["buka tentang", "halaman tentang"]],
    ["buka bantuan", ["buka bantuan", "buka petunjuk", "halaman bantuan"]],
    ["halaman selanjutnya", ["halaman selanjutnya", "halaman berikutnya", "bagian selanjutnya", "bagian berikutnya", "lanjut halaman"]],
    ["halaman sebelumnya", ["halaman sebelumnya", "bagian sebelumnya", "kembali halaman", "kembali bagian"]],
    ["soal berikutnya", ["soal berikutnya", "soal selanjutnya", "pertanyaan berikutnya", "lanjut ke soal", "lanjutkan soal", "lanjut soal"]],
    ["soal sebelumnya", ["soal sebelumnya", "pertanyaan sebelumnya", "kembali ke soal sebelumnya"]],
    ["ulangi soal", ["ulangi soal", "ulang soal", "bacakan soal"]],
    ["baca pilihan", ["baca pilihan", "bacakan pilihan", "baca opsi", "bacakan opsi"]],
    ["ulangi jawaban", ["ulangi jawaban", "ulang jawaban", "cek jawaban", "jawaban saya"]],
    ["kembali", ["kembali", "halaman sebelumnya"]]
  ];
  for (const [resolved, alternatives] of phrases) {
    if (alternatives.some((phrase) => command === phrase || command.includes(` ${phrase} `)
      || command.startsWith(`${phrase} `) || command.endsWith(` ${phrase}`))) {
      return resolved;
    }
  }
  const answerMatch = command.match(/(?:^|\s)(?:pilih(?:lah)?|jawaban|opsi|huruf)(?:\s+(?:opsi|huruf))?\s+(a|b|c|d|be|bi|ce|ci|de|di)(?=$|\s)/);
  if (answerMatch) {
    const spokenLetter = answerMatch[1];
    const letter = ({ be: "b", bi: "b", ce: "c", ci: "c", de: "d", di: "d" })[spokenLetter] || spokenLetter;
    return `pilih ${letter}`;
  }
  return null;
}

function moveToWorksheetQuestion(question) {
  const targetSectionIndex = findQuestionSectionIndex(question.number);
  if (targetSectionIndex < 0) return false;
  if (targetSectionIndex !== sectionIndex) {
    changeSection(targetSectionIndex, { announce: false, focusHeading: false, allowAutoRead: false });
  }
  activeQuestionNumber = question.number;
  const target = document.querySelector(`[data-question-number="${question.number}"]`);
  target?.scrollIntoView({ block: "center", behavior: "smooth" });
  target?.focus({ preventScroll: true });
  return true;
}

function moveWorksheetQuestion(direction) {
  if (activeFeature?.id !== "worksheet") {
    return "Buka LKPD terlebih dahulu untuk menavigasi soal dengan suara.";
  }
  const questions = getWorksheetQuestions();
  const currentQuestion = getActiveWorksheetQuestion();
  const currentIndex = currentQuestion ? questions.findIndex((question) => question.number === currentQuestion.number) : -1;
  const targetIndex = currentIndex < 0 && direction > 0 ? 0 : currentIndex + direction;
  if (targetIndex < 0) return "Ini soal pertama. Tidak ada soal sebelumnya.";
  if (targetIndex >= questions.length) return "Ini soal terakhir. Tidak ada soal berikutnya.";
  const target = questions[targetIndex];
  moveToWorksheetQuestion(target);
  return getQuestionSpeechText(target, true);
}

function moveFeatureSection(direction) {
  if (!activeFeature) {
    return "Kamu masih berada di beranda. Buka fitur terlebih dahulu.";
  }
  const targetIndex = sectionIndex + direction;
  if (targetIndex < 0) {
    return "Ini adalah halaman pertama.";
  }
  if (targetIndex >= activeFeature.sections.length) {
    return "Ini adalah halaman terakhir.";
  }
  changeSection(targetIndex, { announce: false, focusHeading: false, allowAutoRead: false });
  return `Halaman ${targetIndex + 1} dari ${activeFeature.sections.length}. ${getNarration()}`;
}

function processVoiceCommand(transcript) {
  const command = resolveVoiceCommand(transcript);
  if (!command) {
    voiceStatus.textContent = `Ucapan tidak dikenali: “${transcript}”. Coba “Buka LKPD”, “Halaman Selanjutnya”, atau “Pilih A”.`;
    playNarration("Perintah belum dikenali. Coba ucapkan Buka LKPD, Halaman Selanjutnya, atau Pilih A.");
    return;
  }
  const featureCommands = new Map([
    ["buka panduan guru", ["teacher", "Panduan Guru dibuka."]],
    ["buka panduan siswa", ["student", "Panduan Siswa dibuka."]],
    ["buka lkpd", ["worksheet", "LKPD dibuka. Ucapkan Halaman Selanjutnya untuk berpindah bagian atau Soal berikutnya untuk pindah soal."]],
    ["buka materi", ["materials", "Materi Pembelajaran dibuka."]],
    ["buka materi pembelajaran", ["materials", "Materi Pembelajaran dibuka."]],
    ["buka tentang", ["about", "Halaman Tentang dibuka."]],
    ["buka bantuan", ["help", "Bantuan dan Petunjuk dibuka."]]
  ]);
  if (command === "buka beranda") {
    goHome({ announce: false, focus: false });
    playNarration("Beranda dibuka.");
    return;
  }
  if (featureCommands.has(command)) {
    const [featureId, response] = featureCommands.get(command);
    openFeature(featureId, 0, { announce: false, focusHeading: false, allowAutoRead: false });
    playNarration(response);
    return;
  }
  if (command === "kembali") {
    if (navigationHistory.length > 0) {
      goToPreviousPage({ announce: false, focusHeading: false, allowAutoRead: false });
      playNarration("Kembali ke halaman sebelumnya.");
    } else if (activeFeature) {
      goHome({ announce: false, focus: false });
      playNarration("Beranda dibuka.");
    } else {
      playNarration("Kamu sudah berada di beranda.");
    }
    return;
  }
  if (command === "halaman selanjutnya" || command === "halaman sebelumnya") {
    playNarration(moveFeatureSection(command === "halaman selanjutnya" ? 1 : -1));
    return;
  }
  if (command === "soal berikutnya" || command === "soal sebelumnya") {
    if (activeFeature?.id !== "worksheet") {
      playNarration("Perintah itu khusus untuk soal LKPD. Di bagian ini, ucapkan Halaman Selanjutnya.");
      return;
    }
  }
  if (command === "ulangi soal" || command === "baca pilihan" || command === "ulangi jawaban" || /^pilih\s+[abcd]$/.test(command)) {
    if (activeFeature?.id !== "worksheet") {
      playNarration("Perintah itu digunakan di halaman soal LKPD. Ucapkan Buka LKPD terlebih dahulu.");
      return;
    }
    const question = getActiveWorksheetQuestion();
    if (!question) {
      playNarration("Bagian ini bukan pilihan ganda. Ucapkan Halaman Selanjutnya untuk berpindah bagian.");
      return;
    }
    if (command === "ulangi soal") {
      playNarration(getQuestionSpeechText(question));
      return;
    }
    if (command === "baca pilihan") {
      playNarration(`Pilihan untuk soal nomor ${question.number}. ${question.options.map((option) => `${option.letter}. ${option.text}`).join(". ")}`);
      return;
    }
    if (command === "ulangi jawaban") {
      const selectedLetter = localStorage.getItem(`ruang-fisika-lkpd-answer-${question.number}`);
      const selectedOption = question.options.find((option) => option.letter === selectedLetter);
      playNarration(selectedOption
        ? `Jawaban yang tersimpan untuk soal nomor ${question.number} adalah ${selectedLetter}. ${selectedOption.text}`
        : `Belum ada jawaban yang dipilih untuk soal nomor ${question.number}.`);
      return;
    }
    const letter = command.slice(-1).toUpperCase();
    const input = document.querySelector(`input[name="worksheet-answer-${question.number}"][value="${letter}"]`);
    if (!question.options.some((option) => option.letter === letter) || !input) {
      playNarration(`Pilihan ${letter} tidak tersedia untuk soal nomor ${question.number}.`);
      return;
    }
    if (input.disabled) {
      playNarration(`Jawaban soal nomor ${question.number} sudah dikirim dan terkunci. Pilih Coba lagi untuk mengerjakan ulang.`);
      return;
    }
    applyingVoiceAnswer = true;
    try {
      input.checked = true;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    } finally {
      applyingVoiceAnswer = false;
    }
    playNarration(`Jawaban ${letter} untuk soal nomor ${question.number} berhasil dipilih.`);
    return;
  }
  if (command === "soal berikutnya" || command === "soal sebelumnya") {
    playNarration(moveWorksheetQuestion(command === "soal berikutnya" ? 1 : -1));
    return;
  }
}

function updateVoiceButton() {
  const label = voiceListening ? "Matikan pengenalan perintah suara" : "Aktifkan pengenalan perintah suara";
  voiceCommandToggle.setAttribute("aria-label", label);
  voiceCommandToggle.setAttribute("aria-pressed", String(voiceListening));
  voiceCommandToggle.querySelector("span").textContent = label;
}

function initializeSpeechRecognition() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    voiceCommandToggle.disabled = true;
    voiceStatus.textContent = "SpeechRecognition tidak didukung browser ini. Gunakan navigasi keyboard dan kontrol narasi.";
    return;
  }
  try {
    speechRecognition = new Recognition();
  } catch (error) {
    voiceCommandToggle.disabled = true;
    voiceStatus.textContent = `SpeechRecognition tidak dapat disiapkan (${error.message}). Gunakan navigasi keyboard.`;
    return;
  }
  speechRecognition.lang = "id-ID";
  speechRecognition.continuous = true;
  speechRecognition.interimResults = false;
  speechRecognition.maxAlternatives = 5;
  speechRecognition.onstart = () => {
    voiceStatus.textContent = "Mikrofon aktif. Ucapkan perintah dalam bahasa Indonesia.";
  };
  speechRecognition.onresult = (event) => {
    const result = event.results[event.resultIndex];
    if (!result || !result.isFinal) return;
    const transcripts = Array.from(result)
      .map((alternative) => alternative.transcript?.trim())
      .filter(Boolean);
    const transcript = transcripts.find((candidate) => resolveVoiceCommand(candidate)) || transcripts[0] || "";
    recognitionPausedForSpeech = true;
    window.clearTimeout(recognitionRestartTimer);
    try {
      speechRecognition.stop();
    } catch (error) {
      if (error.name !== "InvalidStateError") {
        voiceStatus.textContent = `Mikrofon tidak dapat dihentikan sementara: ${error.message}.`;
      }
    }
    if (transcript) processVoiceCommand(transcript);
    else playNarration("Perintah tidak terdengar. Silakan ulangi.");
  };
  speechRecognition.onerror = (event) => {
    if (event.error === "not-allowed" || event.error === "service-not-allowed") {
      voiceListening = false;
      recognitionPausedForSpeech = false;
      updateVoiceButton();
      voiceStatus.textContent = "Izin mikrofon ditolak. Aktifkan izin mikrofon atau gunakan navigasi keyboard.";
    } else if (event.error === "network") {
      voiceListening = false;
      recognitionPausedForSpeech = false;
      updateVoiceButton();
      voiceStatus.textContent = "Pengenalan suara memerlukan layanan jaringan yang tersedia. Gunakan navigasi keyboard.";
    } else if (event.error === "no-speech") {
      voiceStatus.textContent = "Suara tidak terdeteksi. Silakan ucapkan perintah lagi.";
    } else if (event.error !== "aborted") {
      voiceStatus.textContent = `Pengenalan suara bermasalah (${event.error}). Coba lagi atau gunakan keyboard.`;
    }
  };
  speechRecognition.onend = () => {
    if (voiceListening && !recognitionPausedForSpeech) scheduleRecognitionRestart();
  };
}

function toggleVoiceRecognition() {
  if (!speechRecognition) return;
  if (voiceListening) {
    voiceListening = false;
    recognitionPausedForSpeech = false;
    window.clearTimeout(recognitionRestartTimer);
    try {
      speechRecognition.stop();
    } catch (error) {
      if (error.name !== "InvalidStateError") {
        voiceStatus.textContent = `Mikrofon tidak dapat dimatikan: ${error.message}.`;
      }
    }
    updateVoiceButton();
    voiceStatus.textContent = "Pengenalan suara dimatikan.";
    return;
  }
  voiceListening = true;
  recognitionPausedForSpeech = false;
  updateVoiceButton();
  voiceStatus.textContent = "Mengaktifkan mikrofon. Izinkan akses mikrofon jika diminta.";
  startRecognition();
}

function isTypingTarget(target) {
  return target instanceof Element && Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
}

function isTextEntryTarget(target) {
  if (!(target instanceof Element)) return false;
  const control = target.closest("input, textarea, [contenteditable='true']");
  if (!control) return false;
  if (control instanceof HTMLInputElement && ["radio", "checkbox", "button", "submit", "reset", "file", "image", "range", "color"].includes(control.type)) {
    return false;
  }
  return true;
}

function handleShortcut(event) {
  if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const key = event.key.toLowerCase();
  if (key === "escape" && activeFeature && !isTextEntryTarget(event.target)) {
    event.preventDefault();
    goHome();
    return;
  }
  if (/^[1-6]$/.test(key)) {
    if (isTypingTarget(event.target)) return;
    event.preventDefault();
    const feature = features.find((candidate) => candidate.number === key);
    if (feature) openFeature(feature.id);
    return;
  }
  if (isTypingTarget(event.target)) return;
  const interactiveTarget = event.target instanceof Element
    && Boolean(event.target.closest("button, a, input, select, textarea, [role='button'], [contenteditable='true']"));
  if ((key === " " || key === "spacebar") && !interactiveTarget) {
    event.preventDefault();
    if (isAudioPaused) resumeAudio();
    else if (activeAudioMode === "html" && htmlAudio) pauseAudio();
    else if (activeAudioMode === "browser" && "speechSynthesis" in window && window.speechSynthesis.speaking) pauseAudio();
    else resumeAudio();
    return;
  }
  if (key === "r") replayAudio();
  if (key === "x") stopAudio(true);
}

renderHome();

featureGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-feature]");
  if (button) openFeature(button.dataset.feature);
});
document.querySelector("#brandHome").addEventListener("click", (event) => {
  event.preventDefault();
  goHome();
});
document.querySelector("#headerHome").addEventListener("click", () => goHome());
document.querySelector("#previousPageButton").addEventListener("click", () => goToPreviousPage());
document.querySelector("#welcomeAudio").addEventListener("click", () => playNarration());
document.querySelector("#previousButton").addEventListener("click", () => changeSection(sectionIndex - 1));
document.querySelector("#nextButton").addEventListener("click", () => changeSection(sectionIndex + 1));
document.querySelector("#playAudio").addEventListener("click", () => playNarration());
document.querySelector("#pauseAudio").addEventListener("click", pauseAudio);
document.querySelector("#resumeAudio").addEventListener("click", resumeAudio);
document.querySelector("#repeatAudio").addEventListener("click", replayAudio);
document.querySelector("#stopAudio").addEventListener("click", () => stopAudio(true));
document.querySelector("#audioSpeed").addEventListener("change", (event) => {
  speechRate = Number(event.target.value);
  if (htmlAudio) htmlAudio.playbackRate = speechRate;
  if ("speechSynthesis" in window && window.speechSynthesis.speaking) {
    const narration = lastNarration;
    playNarration(narration);
  }
  audioStatus.textContent = `Kecepatan audio diatur ke ${event.target.selectedOptions[0].text}.`;
});
autoRead.addEventListener("change", () => {
  localStorage.setItem("ruang-fisika-auto-read", String(autoRead.checked));
  audioStatus.textContent = autoRead.checked
    ? "Bacakan bagian otomatis aktif. Jika mengganggu pembaca layar, matikan pilihan ini."
    : "Bacakan bagian otomatis mati. Gunakan tombol Putar narasi kapan saja.";
});
voiceCommandToggle.addEventListener("click", toggleVoiceRecognition);
initializeSpeechRecognition();
document.addEventListener("keydown", handleShortcut);
