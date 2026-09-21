// const fs = require("fs");

// fs.writeFileSync("note.txt", "Hello Node.js");

// const data = fs.readFileSync("note.txt", "utf8");

// console.log(`read.data: ${data}`);

// fs.appendFileSync("note.txt", "ECE-A")

// fs.rmSync("notes.txt")

// call back 

//call back based method 

//create a file 
const fs = require("fs");

fs.writeFile("note.txt", "ECE-A", (err) => {
    console.log("Data successfully written in the file note.txt");
});

fs.readFile("note.txt", "utf8", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log(data);
});


// Update file

fs.appendFile("note.txt", "Hello ECE-A", (err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("Data successfully updated");
});



//delete
fs.rm("note.txt", (err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("File deleted successfully");
});


