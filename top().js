// Implementasi stack sederhana dengan array
class Stack {
  constructor() {
    this.data = []; // array untuk menyimpan elemen stack
  }

  // Menambahkan elemen ke atas stack
  push(item) {
    this.data.push(item);
  }

  // Menghapus elemen teratas stack
  pop() {
    return this.data.pop();
  }

  // Melihat elemen teratas tanpa menghapus
  top() {
    if (this.data.length === 0) {
      return "Stack kosong"; // pesan kalau stack kosong
    }
    return this.data[this.data.length - 1];
  }
}

// ---- Contoh penggunaan ----
const stack = new Stack();

stack.push(10);   // stack = [10]
stack.push(20);   // stack = [10, 20]
stack.push(30);   // stack = [10, 20, 30]

console.log("Elemen teratas:", stack.top()); // 30
console.log("Ambil elemen:", stack.pop());   // 30
console.log("Elemen teratas:", stack.top()); // 20
