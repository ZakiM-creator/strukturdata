function isPalindrome(word) {
    var s = []; // gunakan array sebagai stack
    for (var i = 0; i < word.length; ++i) {
        s.push(word[i]);
    }
    var rword = "";
    while (s.length > 0) { // properti length, bukan fungsi
        rword += s.pop();
    }
    return word === rword; // bisa langsung kembalikan hasil perbandingan
}

var word = "hello";
if (isPalindrome(word)) {
    console.log(word + " is a palindrome.");
}
else {
    console.log(word + " is not a palindrome.");
}
word = "kasur rusak";
if (isPalindrome(word)) {
    console.log(word + " is a palindrome.");
}
else {
    console.log(word + " is not a palindrome.");
}