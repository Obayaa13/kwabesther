
// function message(){
//     return alert("Danger Zone")
// }

// function buy(){
//     document.getElementsByClassName(add-to-cart).innerHTML=select
// }


// document.getElementById("name").innerHTML=("This is a cow");
// alert("Danger Zone")
// prompt("Click to apply")

// let firstnumber = 30;
// let secondnumber = 20;
//   console.log(firstnumber + secondnumber)

//   let reply = prompt("Are you ready for the exam")
//   console.log(reply)

//   document.getElementById("product").src="fish.jpg"
//   document.getElementById("but").style.backgroundColor="red";


// document.getElementById("paragraph").style.fontSize = "xx-large";



// Data types : 
// string: text
// number: 237
// float: 2.4, 5.5
// boolean: yes
// let flower = "drink"

//  let numbers = [1, 2, 3, "boy", "girl"];

//        numbers.push("mother");
//        console.log(numbers);


// let numberOne = 50
// let numberTwo = 5
// let answer =numberOne - numberTwo

// console.log(typeof(flower))
// console.log(answer)

// let firstNumber = Number(prompt("Enter first number"));
// let secondNumber=  Number(prompt("Enter Second number"))
// let answer = firstNumber + secondNumber
// document.getElementById(answ).innerHTML()


// function show(){
// let firstNumber = document.getElementById(calculate).value('')
//   console.log(firstNumber)  
// }
// let answer = calculate();
// function show (){

//     let secondNumber = Number( document.getElementById("secnum") .value)
//     let answer = firstNumber + secondNumber
//       document.getElementById("output").innerHTML=(answer)
// };

// let firstNumber = Number(document.getElementById("fnum") .value)
// console.log(firstNumber)


// function add (nm1, nm2){

//     let answer = nm1 + nm2
//     console.log(answer)
// }

// add (2, 8,)



// let firstnumber = Number(prompt("Enter first number"));
// let secondnumber=  Number(prompt("Enter second number"))
// let thirdnumber=  Number(prompt("Enter third number"))
// let fourthnumber=  Number(prompt("Enter fourth number"))
// let fifthnumber=  Number(prompt("Enter fifth number"))
// console.log(firstnumber+secondnumber+thirdnumber+fourthnumber+fifthnumber)
// let answer = firstNumber + secondNumber

// let add = 

// function one(numberOne){
//     document.getElementById("output").innerHTML=( numberOne)
// }
// function two(numberTwo){
//     document.getElementById("output").value + "numberTwo"
// }
// function three(numberThree){
//     document.getElementById("output").innerHTML=(numberThree)
// }
// function four(numberFour){
//     document.getElementById("output").innerHTML=(numberFour)
// }


function show() {
    document.getElementById("cart").style.visibility = "hidden";
    document.getElementById("select").style.visibility = "visible";
}
function sho() {
    document.getElementById("select").style.visibility = "visible"
}


let test = document.getElementById("itemNumber").value

console.log(test)
function increaseItems() {
    let defaultNumber = Number(document.getElementById("itemNumber").value)

    let newNumber = defaultNumber + 1
    document.getElementById("itemNumber").innerHTML = (newNumber)
    document.getElementById("itemNumber").value = (newNumber)
}
function decreaseItems() {
    let defaultNumber = Number(document.getElementById("itemNumber").value)

    let newNumber = defaultNumber - 1
    document.getElementById("itemNumber").innerHTML = (newNumber)
    document.getElementById("itemNumber").value = (newNumber)
}

function changeCartColor(){
    document.getElementById("name-price-cart").style.backgroundColor="white"
}