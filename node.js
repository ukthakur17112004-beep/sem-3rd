// let a = 10;
// let b = 20;

// let temp = a;
// a = b;
// b = temp;

// console.log(a); 
// console.log(b);


// function hello(){
//     console.log("hello world");
// }
// hello();

console.log ("start");
setTimeout(() => {
    console.log("hello world");
}, 1000);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
