import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function myFunction() {
  //write your code here
 function generateCard() {
    let cardSuit = ["♦", "♥", "♠", "♣"];
    let cardValue = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

    let randomSuit = cardSuit[Math.floor(Math.random() * cardSuit.length)];
    let randomValue = cardValue[Math.floor(Math.random() * cardValue.length)];
    
    document.getElementById("top").innerHTML= randomSuit;
    document.getElementById("number").innerHTML = randomValue;
    document.getElementById("bottom").innerHTML= randomSuit;

let color = (randomSuit === "♥" || randomSuit === "♦") ? "red" : "black";

document.getElementById("top").style.color = color;
document.getElementById("number").style.color = color;
document.getElementById("bottom").style.color = color;
document.getElementById("buttonCard").addEventListener("click", generateCard);
}  

generateCard();

setTimeout (myFunction,10000)
};

