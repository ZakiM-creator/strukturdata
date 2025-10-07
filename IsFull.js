class Stack {
  constructor(maxSize) {
    this.data = [];
    this.maxSize = maxSize; // kapasitas maksimum stack
  }

  push(item) {
    if (this.isFull()) {
      return "Stack penuh! Tidak bisa menambahkan.";
    }
    this.data.push(item);
  }

  pop() {
    if (this.isEmpty()) {
      return "Stack kosong! Tidak bisa menghapus.";
    }
    return this.data.pop();
  }

  top() {
    if (this.isEmpty()) return "Stack kosong!";
    return this.data[this.data.length - 1];
  }

  size() {
    return this.data.length;
  }

  // Mengecek apakah stack kosong
  isEmpty() {
    return this.data.length === 0;
  }

  // Mengecek apakah stack penuh
  isFull() {
    return this.data.length === this.maxSize;
  }
}

// --- Contoh penggunaan ---
const stack = new Stack(3); // maksimal 3 elemen

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack.isFull()); // true (karena sudah 3 elemen)
console.log(stack.push(40)); // "Stack penuh! Tidak bisa menambahkan."
