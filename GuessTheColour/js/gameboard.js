"use strict";

document.addEventListener("DOMContentLoaded", setup)

function setup () {
    let createButton = document.getElementById('startgame');
    //let table = document.getElementById('tableHere');
    createButton.addEventListener("click", createTable);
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
            cells.style.backgroundColor="red";
            cells.className="cells";
            //cells.innerText = ???

            let getDiv = document.getElementsByClassName('tableContentRow')[i];
            getDiv.appendChild(cells);      
        }
    }
}