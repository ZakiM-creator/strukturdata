class Stack {
  constructor() {
    this.data = [];
  }

  push(item) {
    this.data.push(item);
  }

  pop() {
    return this.data.pop();
  }

  top() {
    if (this.data.length === 0) return "Stack kosong";
    return this.data[this.data.length - 1];
  }

  // size() -> jumlah elemen dalam stack
  size() {
    return this.data.length;
  }
}

// --- Contoh penggunaan ---
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);

console.log("Ukuran stack:", stack.size()); // 3
stack.pop();
console.log("Ukuran stack:", stack.size()); // 2
