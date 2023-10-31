"use strict";

document.addEventListener("DOMContentLoaded", setup)

function setup () {
    let createButton = document.getElementById('startgame');
    createButton.addEventListener("click", createTable);
    createButton.addEventListener("click", highlightCell);
    document.body.addEventListener("keydown", cheatcode);
}

function createTable(e){
    e.preventDefault();
    let rowNum = document.getElementById('size').value;
    const table = document.getElementById('gameboard');
    table.textContent = undefined;
    for (let i = 0; i < rowNum; i++){
        let div = document.createElement("div");
        div.className="tableContentRow";
        table.appendChild(div);

        for(let j = 0; j < rowNum; j++){
            let cells = document.createElement("div");
            let difficultyLvl = document.getElementById("difficulty").value;
            let range;
            if (difficultyLvl == 0){
                range = 255; // to redo
            }
            else if (difficultyLvl == 1){
                range = 80;
            }
            else if (difficultyLvl == 2){
                range = 40;
            }
            else{
                range = 10;
            }

            let r = Math.floor(Math.random() * range);
            let g = Math.floor(Math.random() * range);
            let b = Math.floor(Math.random() * range);
            cells.style.backgroundColor="rgb(" + r +"," + g +"," + b +")";
            cells.className="cells";
            let domColor;
            if (r > b && r > g){
                domColor = "red";
                cells.classList.add("redCells");
            }
            else if (g > r && g > b){
                domColor = "green";
                cells.classList.add("greenCells");
            }
            else{
                domColor = "blue";
                cells.classList.add("blueCells");
            }
            let text =  r +"," + g +"," + b + "\n" + domColor;
            let paragraph = document.createElement("p");
            paragraph.innerText = text;
            paragraph.classList.add("cheatCode");
            cells.appendChild(paragraph);

            let getDiv = document.getElementsByClassName('tableContentRow')[i];
            getDiv.appendChild(cells);      
        }
    }
    let button = document.createElement("button");
    button.innerHTML = 'Submit Guesses';
    table.appendChild(button);
}

function highlightCell(e){
    let cellsArray = document.querySelectorAll(".cells");
    cellsArray.forEach(e=>{
        e.addEventListener("click", f=>{
            if (e.classList.contains("selectedCells")){
                e.classList.remove("selectedCells");
            }
            else{
                e.classList.add("selectedCells");
            }
        });
    });
    
}