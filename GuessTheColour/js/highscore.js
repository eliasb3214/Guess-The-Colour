"use strict";

function getScore(numCorrect, numSelected, boardSize, difficulty) 
  {
    const percent = (2 * numCorrect - numSelected) / (boardSize * boardSize);
    return Math.floor(percent * 100 * boardSize * (difficulty + 1));
  }

function getSelectedCellsAmount(){
  return document.getElementsByClassName("selectedCells").length;
}

function getCorrectCellsAmount(){
  let color = document.getElementById("color").value;
  let selectedCells = document.querySelectorAll(".selectedCells");
  let classColorName;

  if (color === 'red'){
    classColorName="redCells";
  }
  else if (color === 'green'){
    classColorName="greenCells";
  }
  else{
    classColorName="blueCells";
  }

    let correct = 0;
    selectedCells.forEach(e =>{
      if (e.classList.contains(classColorName)){
        correct++;
      }
    })
    return correct;

}