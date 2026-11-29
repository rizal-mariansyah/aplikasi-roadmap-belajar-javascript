const lessons = [
  {
    level: 1,
    title: "Mengenal JavaScript",
    duration: "20 menit",
    summary: "Memahami fungsi JavaScript dan menjalankan kode pertama.",
    sections: [
      {
        heading: "Apa itu JavaScript?",
        body: "JavaScript adalah bahasa pemrograman yang membuat halaman web menjadi interaktif. HTML membentuk struktur, CSS mengatur tampilan, dan JavaScript mengatur perilaku halaman.",
      },
      {
        heading: "Menampilkan output",
        body: "Gunakan console.log() untuk menampilkan informasi di Console browser.",
        code: 'console.log("Halo, JavaScript!");\nconsole.log(10 + 5);',
      },
      {
        heading: "Komentar",
        body: "Komentar adalah catatan untuk programmer. JavaScript tidak menjalankan komentar.",
        code: "// Ini komentar satu baris\n/* Ini komentar\n   beberapa baris */",
      },
    ],
    practice:
      "Buat tiga perintah console.log(): nama panggilan, alasan belajar JavaScript, dan hasil 20 + 22.",
    questions: [
      [
        "Apa fungsi utama JavaScript pada web?",
        [
          "Mengatur struktur halaman",
          "Membuat halaman interaktif",
          "Mengganti server",
          "Menyimpan gambar",
        ],
        1,
        "JavaScript mengatur perilaku dan interaksi halaman.",
      ],
      [
        "Perintah untuk menampilkan pesan di Console adalah...",
        ["print()", "echo()", "console.log()", "show()"],
        2,
        "console.log() menampilkan informasi di Console browser.",
      ],
    ],
  },
  {
    level: 1,
    title: "Variabel: let, const, dan var",
    duration: "25 menit",
    summary: "Menyimpan data ke dalam variabel.",
    sections: [
      {
        heading: "Apa itu variabel?",
        body: "Variabel adalah tempat untuk menyimpan nilai agar dapat digunakan kembali.",
      },
      {
        heading: "let dan const",
        body: "Gunakan let jika nilai akan diubah. Gunakan const jika variabel tidak akan diberi nilai baru. Hindari var untuk kode modern.",
        code: 'let umur = 20;\numur = 21;\n\nconst nama = "Ayu";\nconsole.log(nama, umur);',
      },
      {
        heading: "Aturan nama",
        body: "Nama variabel tidak boleh diawali angka, tidak boleh memakai spasi, dan peka huruf besar-kecil. Gunakan camelCase seperti totalBelanja.",
      },
    ],
    practice:
      "Buat variabel nama, umur, dan kota. Gunakan const untuk nama dan let untuk umur.",
    questions: [
      [
        "Variabel yang nilainya tidak bisa ditugaskan ulang adalah...",
        ["let", "const", "var", "change"],
        1,
        "const mencegah penugasan ulang variabel.",
      ],
      [
        "Penulisan nama variabel yang valid adalah...",
        ["2nama", "nama lengkap", "namaLengkap", "let"],
        2,
        "namaLengkap adalah contoh camelCase yang valid.",
      ],
    ],
  },
  {
    level: 1,
    title: "Tipe Data dan Konversi",
    duration: "25 menit",
    summary: "Mengenal string, number, boolean, null, dan undefined.",
    sections: [
      {
        heading: "Tipe data dasar",
        body: "String adalah teks, number adalah angka, boolean bernilai true atau false. Ada juga null untuk nilai kosong yang disengaja dan undefined untuk nilai yang belum diberi nilai.",
      },
      {
        heading: "Memeriksa tipe",
        body: "Operator typeof membantu memeriksa tipe suatu nilai.",
        code: 'const nama = "Budi";\nconst umur = 19;\nconst aktif = true;\nconsole.log(typeof nama);  // string\nconsole.log(typeof umur);  // number',
      },
      {
        heading: "Konversi data",
        body: "Gunakan Number(), String(), atau Boolean() untuk mengonversi nilai secara eksplisit.",
        code: 'const input = "25";\nconst angka = Number(input);\nconsole.log(angka + 5); // 30',
      },
    ],
    practice:
      "Buat satu contoh string, number, dan boolean. Periksa semuanya menggunakan typeof.",
    questions: [
      [
        "Tipe data untuk true dan false adalah...",
        ["string", "number", "boolean", "object"],
        2,
        "true dan false adalah nilai boolean.",
      ],
      [
        "Apa hasil Number('12') + 3?",
        ["123", "15", "9", "NaN"],
        1,
        "String '12' dikonversi menjadi angka 12, lalu ditambah 3.",
      ],
    ],
  },
  {
    level: 1,
    title: "Operator",
    duration: "25 menit",
    summary: "Menggunakan operator aritmatika, perbandingan, dan logika.",
    sections: [
      {
        heading: "Aritmatika",
        body: "Operator +, -, *, /, %, dan ** digunakan untuk operasi matematika.",
        code: "console.log(10 + 3); // 13\nconsole.log(10 % 3); // 1 (sisa bagi)\nconsole.log(2 ** 3); // 8",
      },
      {
        heading: "Perbandingan",
        body: "Gunakan === untuk membandingkan nilai dan tipe secara ketat. Operator lain: !==, >, <, >=, <=.",
        code: 'console.log(5 === "5"); // false\nconsole.log(8 > 3);     // true',
      },
      {
        heading: "Logika",
        body: "&& berarti dan, || berarti atau, sedangkan ! berarti kebalikan.",
      },
    ],
    practice: "Hitung diskon 10% dari harga 50000. Tampilkan hasil akhirnya.",
    questions: [
      [
        "Operator perbandingan yang membandingkan nilai dan tipe adalah...",
        ["=", "==", "===", "!="],
        2,
        "=== adalah strict equality.",
      ],
      [
        "Operator logika AND adalah...",
        ["||", "&&", "!", "%"],
        1,
        "&& menghasilkan true jika kedua kondisi true.",
      ],
    ],
  },
  {
    level: 1,
    title: "Percabangan if, else, dan switch",
    duration: "30 menit",
    summary: "Membuat keputusan berdasarkan kondisi.",
    sections: [
      {
        heading: "if dan else",
        body: "Program menjalankan blok berbeda berdasarkan hasil kondisi true atau false.",
        code: 'const nilai = 82;\nif (nilai >= 75) {\n  console.log("Lulus");\n} else {\n  console.log("Belum lulus");\n}',
      },
      {
        heading: "else if",
        body: "Gunakan else if untuk memeriksa beberapa kondisi secara berurutan.",
      },
      {
        heading: "switch",
        body: "switch cocok untuk memilih satu tindakan berdasarkan satu nilai tertentu.",
        code: 'const hari = "Senin";\nswitch (hari) {\n  case "Senin": console.log("Mulai kerja"); break;\n  default: console.log("Hari lainnya");\n}',
      },
    ],
    practice:
      "Buat program penentu kelulusan: nilai minimal 75 dinyatakan lulus.",
    questions: [
      [
        "Blok yang dijalankan ketika kondisi if bernilai false adalah...",
        ["try", "else", "for", "case"],
        1,
        "else menangani kondisi ketika if tidak terpenuhi.",
      ],
      [
        "Kata kunci untuk menghentikan satu case switch adalah...",
        ["stop", "exit", "break", "return"],
        2,
        "break mencegah eksekusi berlanjut ke case berikutnya.",
      ],
    ],
  },
  {
    level: 1,
    title: "Perulangan",
    duration: "30 menit",
    summary: "Mengulang instruksi menggunakan for, while, dan for...of.",
    sections: [
      {
        heading: "for",
        body: "for biasa digunakan ketika jumlah pengulangan diketahui.",
        code: 'for (let i = 1; i <= 5; i++) {\n  console.log("Perulangan ke-" + i);\n}',
      },
      {
        heading: "while",
        body: "while mengulang selama kondisi masih true. Pastikan ada perubahan kondisi agar tidak terjadi infinite loop.",
        code: "let hitung = 1;\nwhile (hitung <= 3) {\n  console.log(hitung);\n  hitung++;\n}",
      },
      {
        heading: "for...of",
        body: "for...of memudahkan membaca setiap nilai dari array.",
        code: 'const buah = ["apel", "jeruk", "mangga"];\nfor (const item of buah) {\n  console.log(item);\n}',
      },
    ],
    practice: "Buat perulangan yang menampilkan angka 1 sampai 10.",
    questions: [
      [
        "Perulangan yang umum digunakan ketika jumlah iterasi diketahui adalah...",
        ["for", "if", "switch", "const"],
        0,
        "for memiliki bagian inisialisasi, kondisi, dan perubahan.",
      ],
      [
        "Apa risiko jika kondisi while tidak pernah menjadi false?",
        ["Syntax error", "Infinite loop", "Variabel hilang", "CSS rusak"],
        1,
        "Perulangan dapat berjalan terus-menerus.",
      ],
    ],
  },
  {
    level: 2,
    title: "Function dan Return",
    duration: "35 menit",
    summary: "Membuat fungsi agar kode dapat digunakan kembali.",
    sections: [
      {
        heading: "Membuat function",
        body: "Function adalah blok kode yang dapat dipanggil berkali-kali.",
        code: 'function sapa(nama) {\n  console.log("Halo, " + nama);\n}\nsapa("Rina");',
      },
      {
        heading: "Parameter dan return",
        body: "Parameter menerima masukan. return mengirimkan hasil kembali kepada pemanggil fungsi.",
        code: "function tambah(a, b) {\n  return a + b;\n}\nconst hasil = tambah(4, 6);\nconsole.log(hasil); // 10",
      },
      {
        heading: "Arrow function",
        body: "Arrow function adalah bentuk penulisan fungsi yang ringkas.",
        code: "const kali = (a, b) => a * b;\nconsole.log(kali(3, 4));",
      },
    ],
    practice:
      "Buat function hitungLuasPersegi(panjang, lebar) yang mengembalikan hasil perkalian.",
    questions: [
      [
        "Kata kunci untuk mengirim hasil dari fungsi adalah...",
        ["break", "return", "console", "let"],
        1,
        "return mengembalikan nilai dari fungsi.",
      ],
      [
        "Parameter fungsi berfungsi untuk...",
        [
          "Menyimpan CSS",
          "Menerima masukan",
          "Menghapus fungsi",
          "Membuka browser",
        ],
        1,
        "Parameter menjadi tempat menerima nilai saat fungsi dipanggil.",
      ],
    ],
  },
  {
    level: 2,
    title: "Array dan Object",
    duration: "35 menit",
    summary: "Mengelola kumpulan data dan pasangan properti-nilai.",
    sections: [
      {
        heading: "Array",
        body: "Array menyimpan beberapa nilai dalam satu variabel. Indeks array dimulai dari 0.",
        code: 'const buah = ["apel", "jeruk", "mangga"];\nconsole.log(buah[0]); // apel\nbuah.push("pisang");',
      },
      {
        heading: "Object",
        body: "Object menyimpan data dalam bentuk pasangan key dan value.",
        code: 'const siswa = {\n  nama: "Dina",\n  nilai: 90\n};\nconsole.log(siswa.nama);',
      },
      {
        heading: "Mengakses data",
        body: "Array menggunakan indeks, sedangkan object menggunakan nama properti atau notasi kurung siku.",
      },
    ],
    practice:
      "Buat array berisi tiga nama teman dan object produk dengan properti nama serta harga.",
    questions: [
      [
        "Indeks pertama pada array adalah...",
        ["0", "1", "-1", "2"],
        0,
        "Indeks array JavaScript dimulai dari nol.",
      ],
      [
        "Data object disimpan sebagai...",
        ["Baris dan kolom", "Key dan value", "Hanya angka", "Hanya teks"],
        1,
        "Object berisi properti berupa key dan value.",
      ],
    ],
  },
  {
    level: 2,
    title: "Array Methods: map, filter, reduce",
    duration: "40 menit",
    summary: "Mengolah array secara deklaratif.",
    sections: [
      {
        heading: "map()",
        body: "map membuat array baru dari hasil transformasi setiap elemen.",
        code: "const angka = [1, 2, 3];\nconst duaKali = angka.map(n => n * 2);\nconsole.log(duaKali); // [2, 4, 6]",
      },
      {
        heading: "filter()",
        body: "filter membuat array baru yang hanya berisi elemen yang lolos kondisi.",
        code: "const nilai = [60, 80, 90];\nconst lulus = nilai.filter(n => n >= 75);\nconsole.log(lulus); // [80, 90]",
      },
      {
        heading: "reduce()",
        body: "reduce menggabungkan seluruh elemen menjadi satu hasil, misalnya total belanja.",
        code: "const harga = [5000, 2000, 3000];\nconst total = harga.reduce((sum, item) => sum + item, 0);\nconsole.log(total); // 10000",
      },
    ],
    practice:
      "Dari array harga [1000, 2000, 3000], gunakan map untuk menambah PPN 10%, filter untuk harga di atas 2000, dan reduce untuk menghitung total.",
    questions: [
      [
        "Method untuk mengubah setiap elemen dan menghasilkan array baru adalah...",
        ["filter", "map", "reduce", "find"],
        1,
        "map mentransformasikan setiap elemen.",
      ],
      [
        "Method yang cocok untuk menghitung total nilai array adalah...",
        ["reduce", "map", "forEach", "includes"],
        0,
        "reduce mengakumulasi elemen menjadi satu nilai.",
      ],
    ],
  },
  {
    level: 2,
    title: "DOM dan Event",
    duration: "40 menit",
    summary: "Menghubungkan JavaScript dengan elemen HTML.",
    sections: [
      {
        heading: "Memilih elemen",
        body: "DOM adalah representasi dokumen HTML yang dapat diakses dan diubah JavaScript.",
        code: 'const judul = document.querySelector("#judul");\njudul.textContent = "Belajar DOM";',
      },
      {
        heading: "Event listener",
        body: "Event adalah kejadian seperti klik, input, atau submit. addEventListener memasang fungsi saat event terjadi.",
        code: 'const tombol = document.querySelector("#tombol");\ntombol.addEventListener("click", () => {\n  alert("Tombol diklik!");\n});',
      },
      {
        heading: "Membuat elemen",
        body: "JavaScript dapat membuat elemen baru menggunakan document.createElement(), lalu menambahkannya dengan append().",
      },
    ],
    practice:
      "Buat halaman kecil dengan tombol. Saat diklik, ubah teks sebuah paragraf.",
    questions: [
      [
        "Method untuk memilih elemen berdasarkan selector CSS pertama yang cocok adalah...",
        ["getAll()", "querySelector()", "selectOne()", "findElement()"],
        1,
        "querySelector memilih elemen pertama yang cocok.",
      ],
      [
        "Event untuk mendeteksi klik adalah...",
        ["change", "submit", "click", "load"],
        2,
        "Event click terjadi ketika elemen diklik.",
      ],
    ],
  },
  {
    level: 2,
    title: "Scope, Hoisting, dan Closure",
    duration: "35 menit",
    summary: "Memahami jangkauan variabel dan fungsi.",
    sections: [
      {
        heading: "Scope",
        body: "Scope menentukan bagian kode yang dapat mengakses variabel. let dan const memiliki block scope.",
        code: 'const luar = "global";\nfunction contoh() {\n  const dalam = "lokal";\n  console.log(luar, dalam);\n}',
      },
      {
        heading: "Hoisting",
        body: "Hoisting adalah perilaku JavaScript memproses deklarasi sebelum eksekusi. Perilakunya berbeda untuk var, let, const, dan function declaration.",
      },
      {
        heading: "Closure",
        body: "Closure terjadi ketika fungsi mengingat variabel dari scope tempat fungsi itu dibuat.",
        code: "function penghitung() {\n  let angka = 0;\n  return function() {\n    angka++;\n    return angka;\n  };\n}\nconst hitung = penghitung();\nconsole.log(hitung()); // 1",
      },
    ],
    practice:
      "Buat fungsi pembuatCounter yang mengembalikan fungsi untuk menaikkan angka setiap dipanggil.",
    questions: [
      [
        "Scope berkaitan dengan...",
        [
          "Warna halaman",
          "Jangkauan akses variabel",
          "Ukuran file",
          "Kecepatan internet",
        ],
        1,
        "Scope menentukan di mana variabel dapat diakses.",
      ],
      [
        "Closure memungkinkan fungsi...",
        [
          "Mengingat variabel dari scope luar",
          "Menghapus HTML",
          "Mengubah CSS otomatis",
          "Menghentikan browser",
        ],
        0,
        "Closure mempertahankan akses ke lexical environment.",
      ],
    ],
  },
  {
    level: 3,
    title: "Asynchronous JavaScript",
    duration: "45 menit",
    summary: "Memahami callback, Promise, async, dan await.",
    sections: [
      {
        heading: "Mengapa asynchronous?",
        body: "Operasi seperti mengambil data dari server membutuhkan waktu. JavaScript menyediakan mekanisme asynchronous agar pekerjaan lain tetap dapat berjalan.",
      },
      {
        heading: "Promise",
        body: "Promise mewakili hasil operasi asynchronous yang dapat pending, fulfilled, atau rejected.",
        code: 'const janji = new Promise((resolve, reject) => {\n  resolve("Berhasil");\n});\njanji.then(hasil => console.log(hasil));',
      },
      {
        heading: "async dan await",
        body: "async membuat fungsi mengembalikan Promise. await menunggu hasil Promise di dalam fungsi async.",
        code: 'async function ambilData() {\n  try {\n    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.error(error);\n  }\n}',
      },
    ],
    practice:
      "Buat Promise sederhana yang berhasil setelah dipanggil, lalu tangani hasilnya dengan then dan catch.",
    questions: [
      [
        "Status Promise ketika proses masih berjalan adalah...",
        ["fulfilled", "rejected", "pending", "closed"],
        2,
        "pending berarti Promise belum selesai.",
      ],
      [
        "Kata kunci yang digunakan untuk menunggu Promise adalah...",
        ["wait", "await", "then", "async"],
        1,
        "await menunggu penyelesaian Promise di dalam fungsi async.",
      ],
    ],
  },
  {
    level: 3,
    title: "Modules dan Local Storage",
    duration: "40 menit",
    summary: "Memecah kode dan menyimpan data di browser.",
    sections: [
      {
        heading: "JavaScript Modules",
        body: "Module membantu memisahkan kode ke beberapa file. export membagikan fungsi atau nilai, import mengambilnya dari file lain.",
        code: '// matematika.js\nexport function tambah(a, b) {\n  return a + b;\n}\n\n// app.js\nimport { tambah } from "./matematika.js";\nconsole.log(tambah(2, 3));',
      },
      {
        heading: "Local Storage",
        body: "localStorage menyimpan data berbentuk string di browser dan tetap tersedia setelah halaman ditutup.",
        code: 'localStorage.setItem("nama", "Ari");\nconst nama = localStorage.getItem("nama");\nlocalStorage.removeItem("nama");',
      },
      {
        heading: "JSON",
        body: "Gunakan JSON.stringify() untuk mengubah object menjadi string dan JSON.parse() untuk mengubah string JSON menjadi object.",
      },
    ],
    practice:
      "Simpan object profil ke localStorage menggunakan JSON.stringify(), lalu baca kembali dengan JSON.parse().",
    questions: [
      [
        "Perintah untuk mengubah object menjadi string JSON adalah...",
        ["JSON.parse()", "JSON.stringify()", "JSON.object()", "String.json()"],
        1,
        "JSON.stringify mengubah nilai menjadi teks JSON.",
      ],
      [
        "localStorage menyimpan data terutama dalam bentuk...",
        ["Function", "String", "HTML element", "Promise"],
        1,
        "Nilai localStorage disimpan sebagai string.",
      ],
    ],
  },
  {
    level: 4,
    title: "Pengenalan Vue 3 dan Reactivity",
    duration: "45 menit",
    summary: "Mengenal Vue dan sistem data reaktif.",
    sections: [
      {
        heading: "Apa itu Vue?",
        body: "Vue adalah framework JavaScript untuk membangun antarmuka pengguna. Vue membantu menghubungkan data dengan tampilan secara deklaratif.",
      },
      {
        heading: "createApp dan template",
        body: "Aplikasi Vue dimulai dari createApp() dan dipasang ke elemen HTML dengan mount(). Contoh berikut memakai CDN Vue 3.",
        code: '<div id="app">{{ pesan }}</div>\n<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>\n<script>\nconst { createApp } = Vue;\ncreateApp({\n  data() { return { pesan: "Halo Vue!" }; }\n}).mount("#app");\n</script>',
      },
      {
        heading: "ref()",
        body: "Composition API menggunakan ref() untuk membuat nilai primitif yang reaktif. Di JavaScript, nilainya diakses melalui .value.",
        code: 'const { createApp, ref } = Vue;\ncreateApp({\n  setup() {\n    const jumlah = ref(0);\n    function tambah() { jumlah.value++; }\n    return { jumlah, tambah };\n  }\n}).mount("#app");',
      },
    ],
    practice:
      "Jelaskan dengan kata-katamu sendiri perbedaan JavaScript biasa dan Vue. Lalu coba contoh counter Vue di file HTML terpisah.",
    questions: [
      [
        "Vue 3 digunakan terutama untuk membangun...",
        [
          "Database",
          "Antarmuka pengguna",
          "Sistem operasi",
          "Jaringan komputer",
        ],
        1,
        "Vue adalah framework untuk membangun UI.",
      ],
      [
        "Pada Composition API, ref() digunakan untuk...",
        [
          "Membuat nilai reaktif",
          "Menghapus komponen",
          "Membuat database",
          "Mengatur DNS",
        ],
        0,
        "ref membuat nilai reaktif.",
      ],
      [
        "Dalam JavaScript setup(), nilai ref diakses dengan...",
        [".html", ".value", ".data", ".state"],
        1,
        "Di JavaScript, ref memakai .value.",
      ],
    ],
  },
  {
    level: 4,
    title: "Vue Components, Props, dan Emits",
    duration: "45 menit",
    summary: "Membagi UI menjadi komponen yang dapat digunakan ulang.",
    sections: [
      {
        heading: "Components",
        body: "Komponen adalah bagian UI mandiri yang dapat digunakan ulang, misalnya Navbar, ProductCard, atau TodoItem.",
      },
      {
        heading: "Props",
        body: "Props mengirim data dari komponen induk ke komponen anak. Props sebaiknya diperlakukan sebagai data hanya-baca oleh anak.",
        code: "// Komponen anak menerima props\nconst props = defineProps({\n  nama: String\n});",
      },
      {
        heading: "Emits",
        body: "Emits memungkinkan komponen anak mengirim pemberitahuan event kepada induknya.",
        code: 'const emit = defineEmits(["pilih"]);\nfunction pilihItem() {\n  emit("pilih", "Produk A");\n}',
      },
    ],
    practice:
      "Rancang komponen KartuProduk. Tentukan data yang dikirim melalui props dan event yang dikirim melalui emits.",
    questions: [
      [
        "Props digunakan untuk komunikasi...",
        [
          "Anak ke induk saja",
          "Induk ke anak",
          "Browser ke server",
          "CSS ke HTML",
        ],
        1,
        "Props mengirim data dari parent ke child.",
      ],
      [
        "Emits digunakan komponen anak untuk...",
        [
          "Mengirim event ke induk",
          "Mengubah URL server",
          "Menyimpan file",
          "Mengimpor CSS",
        ],
        0,
        "Emits mengirim event dari child ke parent.",
      ],
    ],
  },
  {
    level: 4,
    title: "Vue Router",
    duration: "45 menit",
    summary: "Membuat navigasi antarhalaman pada aplikasi Vue.",
    sections: [
      {
        heading: "Apa itu Vue Router?",
        body: "Vue Router adalah router resmi untuk Vue. Router memetakan URL ke komponen sehingga aplikasi dapat memiliki beberapa halaman.",
      },
      {
        heading: "Konsep route",
        body: "Setiap route memiliki path dan component. RouterView menjadi tempat komponen halaman ditampilkan, sedangkan RouterLink membuat tautan navigasi.",
        code: 'const routes = [\n  { path: "/", component: HomeView },\n  { path: "/about", component: AboutView }\n];',
      },
      {
        heading: "Navigasi",
        body: "Pada proyek Vue, konfigurasi router biasanya dibuat pada file terpisah lalu dipasang ke aplikasi dengan app.use(router).",
      },
    ],
    practice:
      "Rancang tiga route: '/', '/materi', dan '/tentang'. Tentukan komponen yang tampil pada setiap route.",
    questions: [
      [
        "Komponen Vue Router untuk menampilkan halaman sesuai URL adalah...",
        ["RouterLink", "RouterView", "RouterButton", "RoutePage"],
        1,
        "RouterView menjadi outlet tampilan route.",
      ],
      [
        "Konfigurasi router dipasang ke aplikasi menggunakan...",
        [
          "app.use(router)",
          "app.add(router)",
          "app.mount(router)",
          "app.route()",
        ],
        0,
        "Plugin router dipasang dengan app.use(router).",
      ],
    ],
  },
  {
    level: 4,
    title: "Pinia State Management",
    duration: "45 menit",
    summary: "Mengelola state bersama menggunakan Pinia.",
    sections: [
      {
        heading: "Apa itu state management?",
        body: "State management membantu mengelola data yang dipakai banyak komponen, misalnya data pengguna, keranjang belanja, atau tema.",
      },
      {
        heading: "Membuat store",
        body: "Pinia adalah library state management untuk Vue. Store dapat berisi state, getters, dan actions.",
        code: 'import { defineStore } from "pinia";\n\nexport const useCounterStore = defineStore("counter", {\n  state: () => ({ count: 0 }),\n  getters: {\n    double: (state) => state.count * 2\n  },\n  actions: {\n    increment() { this.count++; }\n  }\n});',
      },
      {
        heading: "Menggunakan store",
        body: "Komponen memanggil useCounterStore() untuk memakai state dan action dari store tersebut. Pinia perlu dipasang pada aplikasi Vue melalui app.use(createPinia()).",
      },
    ],
    practice:
      "Rancang store keranjang belanja dengan state items, getter totalItem, dan action tambahItem.",
    questions: [
      [
        "Pinia digunakan untuk...",
        [
          "Mengatur state aplikasi Vue",
          "Mengatur warna browser",
          "Mengganti HTML",
          "Membuat server database",
        ],
        0,
        "Pinia adalah state management untuk Vue.",
      ],
      [
        "Bagian store yang cocok untuk mengubah state melalui fungsi adalah...",
        ["getters", "actions", "template", "props"],
        1,
        "Actions berisi fungsi yang dapat melakukan perubahan state.",
      ],
    ],
  },
  {
    level: 4,
    title: "Proyek Akhir: Todo App Vue",
    duration: "60 menit",
    summary: "Menggabungkan komponen, reactivity, dan state management.",
    sections: [
      {
        heading: "Rencana proyek",
        body: "Buat aplikasi daftar tugas dengan fitur tambah tugas, tandai selesai, hapus tugas, dan filter semua/aktif/selesai.",
      },
      {
        heading: "Pembagian komponen",
        body: "Contoh pembagian: App.vue sebagai halaman utama, TodoForm.vue untuk input, TodoList.vue untuk daftar, dan TodoItem.vue untuk satu tugas.",
      },
      {
        heading: "Pengembangan lanjutan",
        body: "Setelah fitur dasar berjalan, tambahkan penyimpanan lokal, validasi input, tampilan responsif, lalu pertimbangkan Pinia jika state dipakai banyak komponen.",
      },
    ],
    practice:
      "Buat Todo App Vue 3. Bukti selesai: dapat menambah tugas, menandai selesai, menghapus tugas, dan memfilter daftar.",
    questions: [
      [
        "Fitur inti Todo App yang menunjukkan interaksi data adalah...",
        [
          "Menambah dan menghapus tugas",
          "Mengganti wallpaper",
          "Memutar musik saja",
          "Mengubah nama browser",
        ],
        0,
        "Todo App mengelola data tugas melalui interaksi pengguna.",
      ],
      [
        "Jika state tugas dipakai banyak komponen, pilihan yang dapat membantu adalah...",
        ["Pinia", "Canvas", "DNS", "Markdown"],
        0,
        "Pinia dapat mengelola state bersama.",
      ],
    ],
  },
];

const STORAGE_KEY = "jsAcademyProgress_v1";
let current = 0;
let data = loadData();

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      done: Array.isArray(saved.done) ? saved.done : [],
      scores: saved.scores || {},
      notes: saved.notes || {},
    };
  } catch (error) {
    return { done: [], scores: {}, notes: {} };
  }
}
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
}
function showPage(name) {
  document
    .querySelectorAll(".page")
    .forEach((page) => page.classList.remove("active"));
  const target = document.getElementById(name + "Page");
  if (target) target.classList.add("active");
  document
    .querySelectorAll(".nav-link")
    .forEach((button) =>
      button.classList.toggle("active", button.dataset.page === name),
    );
  document.getElementById("mainNav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function updateDashboard() {
  const done = data.done.length;
  const percent = Math.round((done / lessons.length) * 100);
  document.getElementById("totalLessons").textContent = lessons.length;
  document.getElementById("completedLessons").textContent = done;
  document.getElementById("progressPercent").textContent = percent + "%";
  document.getElementById("progressLabel").textContent =
    `${done} dari ${lessons.length} materi`;
  document.getElementById("progressBar").style.width = percent + "%";
  const groups = [...new Set(lessons.map((item) => item.level))];
  document.getElementById("levelCards").innerHTML = groups
    .map((level) => {
      const items = lessons.filter((item) => item.level === level);
      const count = items.filter((item) =>
        data.done.includes(lessons.indexOf(item)),
      ).length;
      const title =
        level === 1
          ? "Fondasi JavaScript"
          : level === 2
            ? "JavaScript Menengah"
            : level === 3
              ? "JavaScript Lanjutan"
              : "Vue.js Ecosystem";
      return `<article class="level-card"><span class="level-number">LEVEL ${level}</span><h3>${title}</h3><p>${count} dari ${items.length} materi selesai</p></article>`;
    })
    .join("");
}
function renderCurriculum() {
  const groups = [...new Set(lessons.map((item) => item.level))];
  document.getElementById("curriculumList").innerHTML = groups
    .map((level) => {
      const items = lessons
        .map((lesson, index) => ({ ...lesson, index }))
        .filter((item) => item.level === level);
      const title =
        level === 1
          ? "Fondasi JavaScript"
          : level === 2
            ? "JavaScript Menengah"
            : level === 3
              ? "JavaScript Lanjutan"
              : "Vue.js Ecosystem";
      return `<section class="level-group"><div class="level-title"><h2>Level ${level} · ${title}</h2><span>${items.filter((item) => data.done.includes(item.index)).length}/${items.length} selesai</span></div>${items.map((item) => `<button class="lesson-row" data-lesson="${item.index}"><span class="lesson-index">${String(item.index + 1).padStart(2, "0")}</span><span class="lesson-info"><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.duration)} · ${escapeHTML(item.summary)}</small></span><span class="status ${data.done.includes(item.index) ? "done" : ""}">${data.done.includes(item.index) ? "✓ Selesai" : "Belum"}</span></button>`).join("")}</section>`;
    })
    .join("");
  document
    .querySelectorAll("[data-lesson]")
    .forEach((button) =>
      button.addEventListener("click", () =>
        openLesson(Number(button.dataset.lesson)),
      ),
    );
}
function openLesson(index) {
  current = index;
  const lesson = lessons[index];
  document.getElementById("lessonContent").innerHTML = `
    <div class="lesson-header"><p class="eyebrow">LEVEL ${lesson.level} · MATERI ${index + 1} DARI ${lessons.length}</p><h1>${escapeHTML(lesson.title)}</h1><p>${escapeHTML(lesson.summary)} · ${escapeHTML(lesson.duration)}</p></div>
    <div class="lesson-body"><article class="content-panel">
      ${lesson.sections.map((section) => `<h2>${escapeHTML(section.heading)}</h2><p>${escapeHTML(section.body)}</p>${section.code ? `<pre><code>${escapeHTML(section.code)}</code></pre>` : ""}`).join("")}
      <div class="tip"><strong>Latihan praktik:</strong><br>${escapeHTML(lesson.practice)}</div>
    </article><aside class="side-panel"><h3>Uji pemahaman</h3><p>Kerjakan kuis setelah membaca materi. Nilai minimal 80% untuk menandai materi selesai.</p><button class="btn primary" id="startQuizBtn">Mulai kuis →</button><button class="btn secondary" id="markDoneBtn">${data.done.includes(index) ? "Materi sudah selesai ✓" : "Tandai sudah dipelajari"}</button><button class="btn secondary" id="nextLessonBtn">Materi berikutnya →</button></aside></div>`;
  showPage("lesson");
  document.getElementById("startQuizBtn").addEventListener("click", openQuiz);
  document.getElementById("markDoneBtn").addEventListener("click", () => {
    if (!data.done.includes(current)) data.done.push(current);
    save();
    updateDashboard();
    renderCurriculum();
    openLesson(current);
  });
  document
    .getElementById("nextLessonBtn")
    .addEventListener("click", () =>
      openLesson(Math.min(current + 1, lessons.length - 1)),
    );
}
function openQuiz() {
  const lesson = lessons[current];
  document.getElementById("quizContent").innerHTML =
    `<div class="page-heading"><p class="eyebrow">UJI PEMAHAMAN</p><h1>${escapeHTML(lesson.title)}</h1><p>Pilih satu jawaban yang paling tepat untuk setiap pertanyaan.</p></div>
  <form id="quizForm">${lesson.questions.map((question, index) => `<div class="quiz-question"><h3>${index + 1}. ${escapeHTML(question[0])}</h3>${question[1].map((option, j) => `<label class="option"><input type="radio" name="q${index}" value="${j}" required><span>${escapeHTML(option)}</span></label>`).join("")}<div id="explain${index}"></div></div>`).join("")}<button class="btn primary" type="submit">Periksa jawaban</button></form><div id="quizResult"></div>`;
  showPage("quiz");
  document.getElementById("quizForm").addEventListener("submit", gradeQuiz);
}
function gradeQuiz(event) {
  event.preventDefault();
  const lesson = lessons[current];
  let correct = 0;
  lesson.questions.forEach((question, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    const answer = selected ? Number(selected.value) : -1;
    const right = answer === question[2];
    if (right) correct++;
    document.getElementById("explain" + index).innerHTML =
      `<p class="explanation">${right ? "✓ Benar." : "✗ Belum tepat."} ${escapeHTML(question[3])}</p>`;
    document
      .querySelectorAll(`input[name="q${index}"]`)
      .forEach((input) => (input.disabled = true));
  });
  const score = Math.round((correct / lesson.questions.length) * 100);
  data.scores[current] = score;
  if (score >= 80 && !data.done.includes(current)) data.done.push(current);
  save();
  updateDashboard();
  renderCurriculum();
  document
    .getElementById("quizForm")
    .querySelector("button[type=submit]").disabled = true;
  document.getElementById("quizResult").innerHTML =
    `<div class="result"><h2>Nilai: ${score}%</h2><p>${score >= 80 ? "Selamat! Kamu lulus materi ini." : "Belum lulus. Baca kembali materi lalu ulangi kuis."}</p><button class="btn secondary" id="reviewBtn">Kembali ke materi</button> <button class="btn primary" id="retryBtn">Ulangi kuis</button></div>`;
  document
    .getElementById("reviewBtn")
    .addEventListener("click", () => openLesson(current));
  document.getElementById("retryBtn").addEventListener("click", openQuiz);
}
function renderNotes() {
  const select = document.getElementById("noteLesson");
  const previous = select.value;
  select.innerHTML = lessons
    .map(
      (lesson, index) =>
        `<option value="${index}">${index + 1}. ${escapeHTML(lesson.title)}</option>`,
    )
    .join("");
  if (previous !== "") select.value = previous;
  loadNote();
  document.getElementById("savedNotes").innerHTML =
    Object.entries(data.notes)
      .filter(([id]) => lessons[Number(id)])
      .map(
        ([id, note]) =>
          `<article class="notes-card"><strong>${escapeHTML(lessons[Number(id)].title)}</strong><p><b>Dipahami:</b> ${escapeHTML(note.understood || "-")}</p><p><b>Belum dipahami:</b> ${escapeHTML(note.confused || "-")}</p><button class="text-btn" data-edit-note="${id}">Edit catatan</button></article>`,
      )
      .join("") ||
    `<p class="muted">Belum ada catatan. Mulai tulis pemahamanmu di atas.</p>`;
  document.querySelectorAll("[data-edit-note]").forEach((button) =>
    button.addEventListener("click", () => {
      select.value = button.dataset.editNote;
      loadNote();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }),
  );
}
function loadNote() {
  const note = data.notes[document.getElementById("noteLesson").value] || {};
  document.getElementById("understood").value = note.understood || "";
  document.getElementById("confused").value = note.confused || "";
}
function saveNote() {
  const id = document.getElementById("noteLesson").value;
  data.notes[id] = {
    understood: document.getElementById("understood").value.trim(),
    confused: document.getElementById("confused").value.trim(),
  };
  save();
  renderNotes();
  alert("Catatan berhasil disimpan.");
}
function continueLearning() {
  const next = lessons.findIndex((lesson, index) => !data.done.includes(index));
  openLesson(next === -1 ? 0 : next);
}

document.querySelectorAll(".nav-link").forEach((button) =>
  button.addEventListener("click", () => {
    const page = button.dataset.page;
    if (page === "notes") renderNotes();
    if (page === "curriculum") renderCurriculum();
    showPage(page);
  }),
);
document
  .querySelectorAll("[data-goto]")
  .forEach((button) =>
    button.addEventListener("click", () => showPage(button.dataset.goto)),
  );
document
  .getElementById("continueBtn")
  .addEventListener("click", continueLearning);
document
  .getElementById("menuToggle")
  .addEventListener("click", () =>
    document.getElementById("mainNav").classList.toggle("open"),
  );
document.getElementById("noteLesson").addEventListener("change", loadNote);
document.getElementById("saveNoteBtn").addEventListener("click", saveNote);
document
  .getElementById("backToLesson")
  .addEventListener("click", () => openLesson(current));
document.getElementById("noteLesson").innerHTML = lessons
  .map(
    (lesson, index) =>
      `<option value="${index}">${index + 1}. ${escapeHTML(lesson.title)}</option>`,
  )
  .join("");
updateDashboard();
renderCurriculum();
