class StackArray {
    constructor(capacity) {
        this.array = new Array(capacity).fill(null);
        this.top = -1; // Stack kosong
    }
    
    push(x) {
        if (this.top < this.array.length - 1) {
            this.top += 1;
            this.array[this.top] = x;
        } else {
            console.log("Stack overflow!");
        }
    }
    
    pop() {
        if (this.top >= 0) {
            let val = this.array[this.top];
            this.top -= 1;
            return val;
        } else {
            console.log("Stack kosong!");
            return null;
        }
    }
    
    peek() {
        return this.top >= 0 ? this.array[this.top] : null;
    }
    
    isEmpty() {
        return this.top === -1;
    }
    
    size() {
        return this.top + 1;
    }
}