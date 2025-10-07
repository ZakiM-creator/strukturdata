function fact(n) {
    var s = new Stack();
    while (n > 1){
        s.push(n--); 
    }
    var produk = 1;
    while (s.length() > 0){
        produk *= s.pop();
    }
    return produk;
}

print(fact(3)); //display 120