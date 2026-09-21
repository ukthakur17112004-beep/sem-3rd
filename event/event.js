// import fs from "fs";

// setTimeout(() => {
//     console.log("SetTimeout");
// }, 1000);

// fs.readFile("intro.txt", "utf8", (err,data)=> {
//     console.log("file read compleated ")
// })

// setInterval(()=> {
//     console.log("Set Interval after 5ms");
// },500);

// setImmediate(()=> {
//     console.log("set Immediate");
// })

import fs from "fs";

fs.readFile("intro.txt", "utf8", (err, data) => {
    console.log("file read completed");

    setTimeout(() => {
        console.log("setTimeout executed");
    }, 2000);

    setImmediate(() => {
        console.log("setImmediate executed");
    });
});