
//QUESTION 2
// class product{

//     constructor(public productId:number|string, public productPrice:number , public productName:string){}
//     getDiscount(productPrice:number,discount:number):number{
//           const newPrice=(productPrice*discount)/100;
//           discount=productPrice-newPrice;
//           return discount;
//     }
// }
// let obj = new product(101,200,"eyeLiner");
// console.log(obj.getDiscount(200,10));

//QUESTION 1
// type employee={
//     id:number,
//     name:string,
//     salary:number,
//     address:string
// }

// let employees:employee[] =[{id:101,name:"simpi",salary:4000,address:"chennai"},
//     {id:102,name:"divyani",salary:5000,address:"ujjain"},
//     {id:103,name:"shivani",salary:6000,address:"indore"}
// ]

// for(let emp of employees){
//     console.log(`${emp.id} ${emp.name} ${emp.salary} ${emp.address}`)
// }

// //QUESTION 4


// //QUESTION 5
// function mergeObject<T,U>(obj1:T,obj2:U){
//     return obj1;
// }

// console.log(mergeObject(10,"simpi"))
// console.log(mergeObject([1,2,3],10));
// console.log(mergeObject([{obj1:2},{obj2:3}],"div"))



// //QUESTION 3
// interface Todo{
//     ids:number,
//     titles:string,
//      completed:boolean
// }
   
// function toggleTodo(todo: Todo):Todo{
//     todo.completed= !todo.completed
//     return todo;
// }

// let task:Todo={
//     ids:1,
//     titles:"todoList",
//     completed:false
// }

// console.log(toggleTodo(task));



//GENERIC FUNCTIONS
// function test<t,u>(a:t[],b:u){
//     return a[0]
// }

// console.log(test([1,2],'hello'));
// console.log(test(['a','b'],{x:20}));
// console.log(test([{a:1},{a:2}],'simpi'))

//DTATYPE  and NARROWING
let v:unknown;
v='hello'

console.log((v as string).length) ;
let arr=[10,20,30]

let arr1:unknown[];
arr1=[{x:10},{y:20}]
console.log(arr1.length)
console.log(arr1[0])

