class Stack {
    constructor() {
        this.stack = [];
    }

    push(item) {
        this.stack.push(item);
    }

    isEmpty() {
        return this.stack.length === 0;
    }
}

//Contoh penggunaan
const s = new Stack();
console.log(s.isEmpty()); // Output: True
s.push(5);
console.log(s.isEmpty()); // Output: False