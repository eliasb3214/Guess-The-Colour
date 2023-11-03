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
function completion() 
{
  let percentage = completionPercentage();
  let msg = "";
  if (percentage == 1) 
  {
    msg = "Success! Percentage: " + Math.round(percentage*100) + "%";
  }
  else if (percentage >= 0.6 && percentage != 1) 
  {
    msg = "Not bad! Percentage: " + Math.round(percentage*100) + "%";
  }
  else 
  {
    msg = "Failure! Percentage: " + Math.round(percentage*100) + "%";
  }
  document.getElementById('completion').innerText = msg;
}

function completionPercentage() 
{
  let numCorrect = getCorrectCellsAmount();
  let percentage = 0;

  if (document.getElementById('color').value === "red") 
  {
    percentage = numCorrect/document.getElementsByClassName('redCells').length;
  }
  else if (document.getElementById('color').value === "blue") 
  {
    percentage = numCorrect/document.getElementsByClassName('blueCells').length;
  }
  else if (document.getElementById('color').value === "green")
  {
    percentage = numCorrect/document.getElementsByClassName('greenCells').length;
  }
  else 
  {
    percentage = 0;
  }

  if (getSelectedCellsAmount() != numCorrect) 
  {
    percentage = percentage - ( (getSelectedCellsAmount()-numCorrect)*0.1);
      if (percentage < 0) 
      {
        percentage = 0;
      }
  }

  return percentage;
}