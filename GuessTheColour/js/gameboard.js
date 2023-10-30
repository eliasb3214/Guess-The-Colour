"use strict";

document.addEventListener("DOMContentLoaded", setup)

function setup () {
    let createButton = document.getElementById('startgame');
    createButton.addEventListener("click", createTable);
    createButton.addEventListener("click", highlightCell);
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
            let r = Math.floor(Math.random() * 255);
            let g = Math.floor(Math.random() * 255);
            let b = Math.floor(Math.random() * 255);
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
            cells.innerText = r +"," + g +"," + b + "\n" + domColor;

            let getDiv = document.getElementsByClassName('tableContentRow')[i];
            getDiv.appendChild(cells);      
        }
    }
    let button = document.createElement("button");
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