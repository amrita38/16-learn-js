// create
let arr =["hii", "puja",100 , "ram"];
console.log(arr[1])

// update
arr[0]="raj"
console.log(arr)

// delete
delete arr[2]
console.log(arr)

// method
console.log(arr.length)

let str=arr.join("*");
console.log(arr)
console.log(str)

// push adding at end 
arr.push("hey")
console.log(arr)
// delete at end
let delI=arr.pop();
console.log(arr+"and deleted value" +delI)
 
// unshift :add at starting
arr.unshift("check")
console.log(arr)

// shift 
let delV =arr.shift();
console.log(arr+"and deleted value" +delV)
