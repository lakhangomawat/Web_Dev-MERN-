// let & const => it is the block scope variable

if(1 == 1){
    let x = "lakhan"; // let ka scope yahi curly braces ke ander khatam ho chuka hai
    // const y = "ranveer"
}

// we can't print the value of x outside the bracket
// becoz x is not defind outside the bracket
console.log(x);