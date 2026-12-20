console.log("Hello World!\n==========\n");

// Exercise 1 Section
console.log("EXERCISE 1:\n==========\n");

const numbers = [2, 22, 12, 17, 18, 39, 129];

function arraySum(numbers) {
    let sum = 0;

    numbers.forEach(number => {
        sum += number;
    });
    return sum;
}

console.log(arraySum(numbers));

// Exercise 2 Section
console.log("EXERCISE 2:\n==========\n");
let book = {};

book.title = "The Hobbit by J.R.R Tolkien";
book.pages = 295;
book.readCount = 3;

book.info = function () {
    return `${this.title}, ${this.pages} pages, read ${this.readCount} times.`
}

console.log(book.info());

// Exercise 3 Section
console.log("EXERCISE 3:\n==========\n");
let sentence = "The quick brown fox jumps over the lazy dog";

let words = (function(sentence) {
    let words = sentence.split(" ");

    words.forEach((word, index, array) => {
        let letters = word.split("");
        array[index] = letters.reverse().join("");
    });

    return words.join(" ");
})(sentence);

console.log(words);

// Exercise 4 Section
console.log("EXERCISE 4:\n==========\n");
