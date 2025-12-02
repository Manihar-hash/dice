document.querySelector("button").addEventListener("click", function() {

let randomnumber1 = Math.floor(Math.random() * 6) + 1;
let randomimage = "dice" + randomnumber1 + ".png";
let randomimagesource = "./images/" + randomimage;
 let image1 = document.querySelectorAll("img")[0];
 image1.setAttribute("src", randomimagesource);

 let randomnumber2 = Math.floor(Math.random() * 6) + 1;
let randomimages = "dice" + randomnumber2 + ".png";
let randomimagesources = "./images/" + randomimages;
 let image2 = document.querySelectorAll("img")[1];
 image2.setAttribute("src", randomimagesources);
 if (randomnumber1 > randomnumber2) {
    document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!"
 } else if (randomnumber2 > randomnumber1) {
    document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩"
 } else {
    document.querySelector("h1").innerHTML = "Draw!"
 }
});