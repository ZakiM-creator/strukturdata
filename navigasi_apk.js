// ...existing code...
class AplikasiMobileHistory { 
    constructor() { // Konstruktor dipanggil saat membuat instance baru.
        this.history = []; // Inisialisasi properti 'history' sebagai array kosong yang menyimpan jejak aplikasi.
    }
    
    push(app) { // method push: menambahkan nama aplikasi ke 'history'      // Kompleksitas: O(1) untuk push ke array.
        this.history.push(app);              // tambahkan app ke akhir array
        console.log("Mengunjungi: ", app);  // tampilkan pesan kunjungan
    }

    back() {     // method back: kembali ke aplikasi sebelumnya
        if (this.history.length > 0) {              // cek ada riwayat?
            const last_app = this.history.pop();    // keluarkan/ambil aplikasi terakhir (current)
            if (this.history.length > 0) {          // setelah pop, cek apakah masih ada sebelumnya
                const kembaliKe = this.history[this.history.length - 1]; // lihat aplikasi sekarang (sekarang adalah akhir array)
                console.log("Kembali ke: ", kembaliKe); // tampilkan aplikasi tujuan kembali
            } else {
                // Jika tidak ada lagi setelah pop, berarti user keluar dari last_app
                console.log("Keluar dari", last_app, "- tidak ada riwayat tersisa");
            }
        } else {
            // Jika array kosong saat dipanggil, tidak ada yang bisa dikembalikan
            console.log("Tidak ada riwayat untuk kembali.");
        }
    }
}

// Buat instance baru dari AplikasiMobileHistory
const app = new AplikasiMobileHistory();

// Urutan operasi yang dieksekusi setelah membuat instance:
// 1) push("J") -> history = ["J"], cetak "Mengunjungi: J"
// 2) push("2") -> history = ["J", "2"], cetak "Mengunjungi: 2"
// 3) push("1") -> history = ["J", "2", "1"], cetak "Mengunjungi: 1"
// 4) back()    -> pop "1", history = ["J","2"], cetak "Kembali ke: 2"
// 5) back()    -> pop "2", history = ["J"], cetak "Kembali ke: J"
// 6) back()    -> pop "J", history = [], cetak "Keluar dari J - tidak ada riwayat tersisa"
app.push("J");
app.push("2");
app.push("1");
app.back();
app.back();
app.back();