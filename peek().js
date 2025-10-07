class Stack {
    constructor() {
        this.stack = [];
    }

    push(item) {
        // Ditambahkan metode push
        this.stack.push(item);
    }

    peek() {
        if (this.stack.length === 0) {
            return "Stack Kosong";
        }
        return this.stack[this.stack.length - 1];
    }
}

// Contoh penggunaan
const s = new Stack();
s.push(5);
s.push(10);
console.log(s.peek()); // Output: 10
console.log(s.stack); // Stack tetap [5,10]