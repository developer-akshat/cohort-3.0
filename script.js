 

// var age = Number( prompt("Enter Your age"))
// console.log(age);
// if (age < 18){
//     var a = 18-age;

// }
// if (age >=18) {
//     console.log("Congratulations!  You can vote");
    
    
// }
// else{
//     console.log("You are under age. You need to wait for", a, "years more.");
    
// }
//  var b = 22/7

// console.log(b);

// var score = 20;



// score += 10;

// console.log(score);
 
// var c =  Boolean("true")
// console.log(c);

// var d = "5" - 2;
// console.log(d);

// var e = 4 + 9
// console.log(e);

// var f = 25%4
// console.log(f);

// var num = Number(prompt("Enter any number"))
// var a = 1
// while(a<=10){
//     console.log(num,"X",num*a);
//     a++
// }
// let name = () =>{
//     prompt('Enter your name')}
// function mainroad(a){
//     console.log("I am Main Road");
//     a()
    
// }
// function footpath(){
//      console.log("I am footpath")
// }

// mainroad(footpath)

// function add(a,b){
//     console.log(a+b)
    
   
// }
// add(20,10)

// function sqr(a){
//     console.log(a*a)
// }
// sqr(5)

// function even(a,b){
//     b = 2
//     if(a%b == 0){
//         console.log("This is even number.")

//     }else{
//         console.log("This is odd number.")
//     }
// }

// even(180)

// function cel(c,f){
//     console.log(f = (c*1.8) + 32);
// }
// cel(25)
// function greet (user = "Guest"){
//     console.log(`Hey ${user} Welcome to the Sheriyansh Coding School. `)
// }
// greet("Akshat")

// function great(a,b){
//     if (a > b) {
//         return a
//     } else {
//         return b
//     }
// }
// console.log(great(1,10))

// function rect(l,b){
//     return l*b 
// }
// console.log(rect(5,9));

// function age(a){
//     if (a >=18){
//         console.log("You are adult.")
//     }
//     else{
//         console.log(" You are minor.");
        
//     }
// }
// age(25)

// function restring(str){
//     return str.split("").reverse().join("");
// }
// console.log(restring("hello"))

//  var a =() =>  console.log("Hello")
// a()

// function sum(a){
//  var b = BigInt(prompt("Enter number")) 
//  console.log(b)

// }
// sum(123320)

// arr = [10,20,30,40]
// arr[10] = 100
// console.log(arr);

// var arr = [10,20,30,25,40]

// arr

//  console.log(arr);


//  var obj = {
//     name:'Akshat',
//     age:16,
//     class:8,
//     school: {
//       name:  'CMS International School',
//     }
//  }
//  var obj2 = JSON.parse(JSON.stringify(obj)) 
//  obj2.school.name = "ITI"
//  obj.Roll = 20


//   var obj3 = obj 
//   obj3.school.name = "Amity University"


//   console.log(obj3);
//   console.log(obj);
//   console.log(obj2);

 

 

// function User(name, role) {
//   this.name = name;
//   this.role = role;
// }

// const newEmploye = new User('Akash','MERN')
// const newEmploye1 = new User('Sarthack','Full Stack Developer')
// const newEmploye2 = new User ('Aman','Backend')
// console.log(newEmploye)
// console.log(newEmploye1)
// console.log(newEmploye2)



// function a (){
//     console.log("a")
//     b()
//     function b (){
//         console.log("b")
//         c()
//         function c(){
//             console.log("c")
//         }
//     }
// }
// a()

// function calculateCompoundInterest(P, r, t, n) {
//     // Write your logic here
//   P*(1+r/n)^(n*t)
     
// }

// console.log(calculateCompoundInterest(1000,0.5,10,4))

// function orderfood(){
//   let myOrder = new Promise(function (resolved , reject ){
//     console.log('Your order is coming...');
//     let orderStatus = false 
//     setTimeout(function (){
//       if (orderStatus) {
//         console.log("Delivery wale bhaiya aa gaye hai");
//         resolved();
//         ;
//       } else {
//         console.log("Your order is rejected")
//       }
//     }, 3000);
    
//   })
// }
// orderfood()

function orderProduct(){
  let order = new Promise (function(fullfill,reject){

    console.log('Your order is confirmed ✅')

    let orderstatus = true
    

    setTimeout(function(){
      if (orderstatus) {
      console.log('Your order has been shipped.📦')
      fullfill();
    } else {
      console.log("Your order is cancel as per your request.❌")
      reject()
    }
    },2000)
    
  })
   order.then(function (){
  console.log('Your order is out of delivery.📨')
})
.then(function(){
  console.log('Your order has been delivered successfully.✅')
})
.catch(function(){
  console.log('Your order amount has been refunded.💸')
})
}

orderProduct()