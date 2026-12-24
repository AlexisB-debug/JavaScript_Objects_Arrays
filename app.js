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
let csvData = "name,age\nFrodo,50\nSam,38\nMerry,36\nPippin,26";

// Parse the string into an array of rows (split based on every newline character)
let rows = csvData.split("\n");

// Split the first row into an array of string headers
// The first row is the table headers, the subsequent rows are the body.
// Split the first row, or headers, into individual strings based on the, delimiter
let headers = rows[0].split(",");

// Define the result array before the loop
let result = [];

// Iterate over each remaining row (or table body row) in the array (starting at index 1 to skip headers)
for (let i = 1; i < rows.length; i++) {
    // Split the data values by comma
    let values = rows[i].split(",");
    // Create an object and assign the parsed values
    let obj = {};
    values.forEach((value, index) => {
        obj[headers[index]] = isNaN(value) ? value : Number(value);
    });    

    // Add each new object to the result array
    result.push(obj);
}

console.log(result);
