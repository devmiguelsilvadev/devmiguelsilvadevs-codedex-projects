let selectIdStone = document.getElementById("stone");
let randomNumber = Math.floor(Math.random() * 9) + 1;

if(randomNumber === 1) {
  selectIdStone.style.backgroundColor = "red";
}
else if(randomNumber === 2) {
  selectIdStone.style.backgroundColor = "orange";
}
else if(randomNumber === 3) {
  selectIdStone.style.backgroundColor = "yellow";
}
else if(randomNumber === 4) {
  selectIdStone.style.backgroundColor = "green";
}
else if(randomNumber === 5) {
  selectIdStone.style.backgroundColor = "blue";
}
else if(randomNumber === 6) {
  selectIdStone.style.backgroundColor = "#4169e1";
}
else if(randomNumber === 7) {
  selectIdStone.style.backgroundColor = "00008b";
}
else if(randomNumber === 8) {
  selectIdStone.style.backgroundColor = "purple";
}
else {
  selectIdStone.style.backgroundColor = "black";
}
