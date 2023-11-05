"use strict";

document.addEventListener("DOMContentLoaded", setup)

/**
 * this function  makes use of all the functions created before through event listeners
 */
function setup () {
    let createButton = document.getElementById('startgame');
    document.getElementById('color').addEventListener('change', changeColour);
    changeColour();
    document.getElementById('size').addEventListener("input", setup);
    document.getElementById('playername').addEventListener("input", setup);
    createButton.addEventListener("click", createTable);
    createButton.addEventListener("click", highlightCell);
    document.body.addEventListener("keydown", cheatcode);
    getPreviousScores();
    //clear high scores
    document.getElementById("clear").addEventListener("click", (e)=>{
        localStorage.clear();
        document.querySelector('#Score').textContent = undefined;
        document.querySelector('#playerName').textContent = undefined;
    })
    descendingOrder();
}

/**
 * this function creates a table once the start game button is pressed
 */
function createTable(e){
    document.getElementById('startgame').disabled = true;
    document.getElementById("playername").disabled = true;
    document.getElementById("size").disabled = true;
    document.getElementById("color").disabled = true;
    document.getElementById("difficulty").disabled = true;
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

            //difficulty
            let range1, range2, r,g,b;
            if (difficultyLvl == 0){
                r = Math.floor(Math.random() * 255);
                g = Math.floor(Math.random() * 255);
                b = Math.floor(Math.random() * 255);
            }
            else if (difficultyLvl == 1){
                range1 = Math.floor(Math.random() * 255);
                r = range1;
                if(r == 255){
                    range1 = 255-40;
                    range2 = 255;
                    g = Math.floor(Math.random() * (range2-range1+1) +  range1);
                    b = Math.floor(Math.random() * (range2-range1+1) +  range1);
                }
                else if (r > (255-40)){
                    range1-=40;
                    range2 = 255;
                    g = Math.floor(Math.random() * (range2-range1+1) +  range1);
                    b = Math.floor(Math.random() * (range2-range1+1) +  range1);
                }

                else if (r-40 <= 0){
                    range1 +=40;
                    g = Math.floor(Math.random() * (range1));
                    b = Math.floor(Math.random() * (range1));
                }
                
                else{
                    let range3 = range1;
                    range1 = range3-40;
                    range2 = range3+40;
                    g = Math.floor(Math.random() * (range2-range1+1) + range1);
                    b = Math.floor(Math.random() * (range2-range1+1) + range1);
                }
            }
            
            else if (difficultyLvl == 2){
                range1 = Math.floor(Math.random() * 255);
                r = range1;
                if(r == 255){
                    range1 = 255-10;
                    range2 = 255;
                    g = Math.floor(Math.random() * (range2-range1+1) +  range1);
                    b = Math.floor(Math.random() * (range2-range1+1) +  range1);
                }
                else if (r > (255-10)){
                    range1-=10;
                    range2 = 255;
                    g = Math.floor(Math.random() * (range2-range1+1) +  range1);
                    b = Math.floor(Math.random() * (range2-range1+1) +  range1);
                }

                else if (r-10 <= 0){
                    range1 +=10;
                    g = Math.floor(Math.random() * (range1));
                    b = Math.floor(Math.random() * (range1));
                }
                
                else{
                    let range3 = range1;
                    range1 =range3- 10;
                    range2 = range3+10;
                    g = Math.floor(Math.random() * (range2-range1+1) + range1);
                    b = Math.floor(Math.random() * (range2-range1+1) + range1);
                }
            }
            else{
                range1 = Math.floor(Math.random() * 255);
                r = range1;
                if(r == 255){
                    range1 = 255-5;
                    range2 = 255;
                    g = Math.floor(Math.random() * (range2-range1+1) +  range1);
                    b = Math.floor(Math.random() * (range2-range1+1) +  range1);
                }
                else if (r > (255-5)){
                    range1-=5;
                    range2 = 255;
                    g = Math.floor(Math.random() * (range2-range1+1) +  range1);
                    b = Math.floor(Math.random() * (range2-range1+1) +  range1);
                }

                else if (r-5 <= 0){
                    range1 +=5;
                    g = Math.floor(Math.random() * (range1));
                    b = Math.floor(Math.random() * (range1));
                }
                
                else{
                    let range3 = range1;
                    range1 =range3-5;
                    range2 = range3+5;
                    g = Math.floor(Math.random() * (range2-range1+1) + range1);
                    b = Math.floor(Math.random() * (range2-range1+1) + range1);
                }
            }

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
    button.id = "endgame";
    table.appendChild(button);
    document.getElementById('endgame').addEventListener("click", endgame);
    document.getElementById('completion').textContent = undefined;
    
    
}

/**
 * this function highlights a cell that has been selected
 */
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