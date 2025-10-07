class Stack {
    constructor() {
        this.stack = [];
    }

    push(item) {
        this.stack.push(item);
    }

    pop() {
        if (this.stack.length === 0) {
            return "Stack Kosong";
        }
        return this.stack.pop();
    }
}

// Contoh penggunaan
const s = new Stack();
s.push(5);
s.push(10);
s.push(15);
console.log(s.pop()); // Output: 10
console.log(s.stack); // Output: [5]