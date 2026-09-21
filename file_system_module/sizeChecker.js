const fs = require("fs");
const path = require("path");

function sizeChecker(filename) {
    const limit = 2 * 1024 * 1024; // 2 MB

    const filePath = path.join(__dirname, filename);

    fs.stat(filePath, (err, stats) => {
        if (err) {
            console.log("File not found");
            return;
        }

        if (stats.size > limit) {
            console.log("File size is greater than 2 MB");
        } else {
            console.log("File size is within the 2 MB limit");
        }

        console.log("File size:", stats.size, "Bytes");
    });
}

sizeChecker("notes.txt");