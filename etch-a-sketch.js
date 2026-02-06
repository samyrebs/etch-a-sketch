
const main_container = document.querySelector(".main_container");
function generateSquares(dimension){
    const rows = new Array(dimension);
    for(let i = 0; i < dimension; i++){
        rows[i] = document.createElement("div");
        rows[i].classList.add("column");
        main_container.appendChild(rows[i]);
        for(let j = 0; j < dimension; j++){
            rows[i].appendChild(document.createElement('div')).classList.add("square");
        }
    }
    const squares = document.querySelectorAll(".square");
    // makes squares random colors (can be removed)
    squares.forEach(element => {
        element.style.backgroundColor = getRandomColor();
    })
    for(let i = 0; i < squares.length; i++){
        squares[i].addEventListener("mouseenter", () =>{
            
            squares[i].style.backgroundColor = getRandomColor();
            let temp = Number(getComputedStyle(squares[i]).opacity);
            console.log(temp);
            temp += .1;
            console.log(temp);
            squares[i].style.opacity = String(temp);
            console.log(squares[i].style.opacity);

            //Choose either top or below, top does opacity, bottom changes to white instantly.
            
            //squares[i].style.backgroundColor = "white";
        })

    }
}
generateSquares(16);

function getRandomColor() {
  var letters = '0123456789ABCDEF';
  var color = '#';
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function generateNew(){
    document.querySelectorAll(".square").forEach(element =>{
        element.remove();
    })
    document.querySelectorAll(".column").forEach(element =>{
        element.remove();
    })
    let newDimension = prompt("Pick a new size for the grid, up to 100");
    if(newDimension > 0 && newDimension <= 100){
        generateSquares(newDimension);
    } else {
        alert("Invalid number, please choose a number from 1-100");
        generateNew();
    }
}
const button = document.querySelector("#reset");

button.addEventListener("click", generateNew);