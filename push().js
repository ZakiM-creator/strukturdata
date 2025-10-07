class Stack {
    constructor() {
        this.stack = [];
    }

    push(item) {
        this.stack.push(item);
        console.log('pushed: ', item); // tampilkan saat push dipanggil
    }
}

// Contoh penggunaan
const s = new Stack();
s.push(5);
console.log('stack sekarang: ', s.stack); //tampilkan isi stack