// function decleartion
function add(a,b){
    console.log(a+b);
}
add(7,2)
add(2,4)

function mul(a,b){
    return a*b
}
let multi= mul(5,4)
console.log(multi)

// function expression
const sub=function(a,b){
    return a-b;

}
let subtract=sub(9,4)
console.log(subtract)

// arrow function
let div=(a,b)=>a/b;
let division =div(4,2);
console.log(division)

let fullname=function(fname, lname ="mam"){
    console.log("hii my name is " +fname+lname)
}
fullname("amrita" , "shaw")

let intro=(name, course , age)=>(
    // console.log("My name is " + name + "and i am doing " + course+ " i am " +age + " years old")
    
    // tamplate literals
    console.log(`hii my name is ${name} and i am doing ${course}, i am ${age} years old}`)  
)
intro( "puja" , "cs", 11)

