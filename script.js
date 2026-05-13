console.log("Part 2: Expanding Functionality");
// Prints the title for Part 2

console.log("====================================================");
// Prints a separator line for readability


const csv =
`ID,Name,Occupation,Age
42,Bruce,Knight,41
57,Bob,Fry Cook,19
63,Blaine,Quiz Master,58
98,Bill,Doctor’s Assistant,26`;
// Stores the CSV data as a multiline string


// ============================================
// PART 2: Parse CSV into 2D Array
// ============================================

let results = csv.split("\n").map(row => row.split(","));
// 1. csv.split("\n")
// Splits the big CSV string into an array of rows
// 2. .map(...)
// Loops through each row in that array
// Transforms each row into something new
// 3. row.split(",")
// Splits each row into individual columns


let columnCount = results[0].length;
// Counts how many columns are in the first row dynamically

console.log("Column Count:", columnCount);
// Prints number of columns

console.log(results);
// Prints the full 2D array



// ============================================
// PART 3: Transform into Array of Objects
// ============================================

console.log("\nPart 3: Transforming Data");
// Prints title for Part 3

console.log("====================================================");
// Prints separator line

let headers = results[0];
// Stores the first row as the headers

let objects = [];
// Creates an empty array to store objects


for (let i = 1; i < results.length; i++) {
  // Starts at row 1 to skip the header row

  let obj = {};
  // Creates an empty object for current row

  for (let j = 0; j < headers.length; j++) {
    // Loops through each column

    obj[headers[j].toLowerCase()] = results[i][j];
    // Uses lowercase header as object key
    // Assigns matching row value
  }

  objects.push(obj);
  // Adds completed object to objects array
}

console.log(objects);
// Prints array of objects



// ============================================
// PART 4: Sorting and Manipulating Data
// ============================================

console.log("\nPart 4: Sorting and Manipulating Data");
// Prints title for Part 4

console.log("====================================================");
// Prints separator line


objects.pop();
// Removes the last object from array


objects.splice(1, 0, {
  id: "48",
  name: "Barry",
  occupation: "Runner",
  age: "25"
});
// Inserts Barry at index 1
// 1 = insert position
// 0 = remove nothing


objects.push({
  id: "7",
  name: "Bilbo",
  occupation: "None",
  age: "111"
});
// Adds Bilbo to the end of the array

console.log(objects);
// Prints updated array


let totalAge = 0;
// Stores running total of ages


// for (let i = 0; i < objects.length; i++) {
//   // Loops through all objects

//   totalAge += Number(objects[i].age);
//   // Converts age string to number
//   // Adds it to totalAge
// }

for (let person of objects) {
  totalAge += Number(person.age);
}


let averageAge = totalAge / objects.length;
// Calculates average age

console.log("Average Age:", averageAge);
// Prints average age



// ============================================
// PART 5: Convert Back to CSV
// ============================================

console.log("\nPart 5: Full Circle");
// Prints title for Part 5

console.log("====================================================");
// Prints separator line


let newCSV = headers.join(",") + "\n";
// Joins header array into comma-separated string
// Adds newline after header row


for (let i = 0; i < objects.length; i++) {
  // Loops through each object

  newCSV += Object.values(objects[i]).join(",");
  // Gets all object values
  // Joins them with commas
  // Adds row to CSV string

  if (i < objects.length - 1) {
    // Checks if it is not the last row

    newCSV += "\n";
    // Adds newline between rows
  }
}

console.log(newCSV);
// Prints final CSV string