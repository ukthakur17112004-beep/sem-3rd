const fs = require("fs")
const path = require("path")

const filePath = path.join(__dirname, "notes.txt")

fs.stat(filePath, (err, stats) => {
    if (err) {
        console.log(err)
        return
    }

    console.log("Information about [notes.txt]", typeof(stats))
    
})