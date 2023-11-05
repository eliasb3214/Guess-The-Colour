"use strict";

/**
 * this function gives the score of a player
 * @param {int} numCorrect the number of cells correct in the gameboard
 * @param {int} numSelected the number of cells selected by the player
 * @param {int} boardSize the size of the gameboard (number of total cells)
 * @param {int} difficulty the difficulty of the game, ranges from 0 to 3
 * @return {int} the score of the player
 */
function getScore(numCorrect, numSelected, boardSize, difficulty) 
  {
    const percent = (2 * numCorrect - numSelected) / (boardSize * boardSize);
    return Math.floor(percent * 100 * boardSize * (difficulty + 1));
  }

/**
 * this function gives the number of cells selected by the player
 * @return {int} length of selectedCells class
 */
function getSelectedCellsAmount(){
  return document.getElementsByClassName("selectedCells").length;
}

/**
 * this function gives the number of cells that correspond to the colour that needs to be guessed in the gameboard
 * @return {int} number of cells corresponding to the given colour in setup
 */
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

/**
 * this function sends the score to the score board when the user is done guessing. If there is already a top 5, the score must be greater than
 * what currently exists in the score board for it to be sent.
 */
function sendScore(){
  let size = document.getElementById("size").value;
  let difficulty = document.getElementById("difficulty").value;
  let playerName = document.getElementById("playername").value;
  let score = getScore(getCorrectCellsAmount(), getSelectedCellsAmount(), size, difficulty);

  //final arrays to send to localStorage
  let highScores = [];
  let namesList = [];
  //first copy previous scores & names
  if (localStorage.length!=0){
    highScores = (JSON.parse(localStorage.getItem(localStorage.key(0))));
    namesList = (JSON.parse(localStorage.getItem(localStorage.key(1))));
}

  //do not allow more than 5 highscores (top 5)
 if (highScores.length !== 5){
    highScores.push(score);
    namesList.push(playerName);
 }
 else{
      //only allow to push score if it is greater than the smallest one 
      descendingOrder(highScores,namesList);
      if (score > highScores[highScores.length-1]){
        highScores[highScores.length-1] = score;
        namesList[namesList.length-1] = playerName;
      }
 }
 descendingOrder(highScores,namesList);
 document.querySelector('#Score').textContent = undefined;
 document.querySelector('#playerName').textContent = undefined;
 
  createHighScore(highScores,namesList);
  replaceLocalStorage(highScores, namesList);
}

/**
 * this function is used to check if there were already previous scores stored in localStorage. If yes, then add them to the score board.
 */
function getPreviousScores(){
  if (localStorage.length!=0){
    //final arrays to send to localStorage
    let highScores = [];
    let namesList = [];
    //first copy previous scores & names

      highScores = (JSON.parse(localStorage.getItem(localStorage.key(0))));
      namesList = (JSON.parse(localStorage.getItem(localStorage.key(1))));
      descendingOrder(highScores,namesList);

    createHighScore(highScores, namesList);
}
}

/**
 * this function take sorts arrays in descending order.
 * @param {*} highScores takes the array of high scores and sorts it in descending order
 * @param {*} nameList takes the array of lists and gets sorted according to the high scores
 */
function descendingOrder(highScores, nameList){

  for (let i = 0; i<highScores.length; i++){
    for (let j = i; j < highScores.length; j++){
      let temp1 = highScores[i];
      let temp2 = nameList[i];
      if (highScores[i] < highScores[j]){
        highScores[i] = highScores[j];
        highScores[j] = temp1;
        nameList[i] = nameList[j];
        nameList[j] = temp2;
      }
    }
  }
}

/**
 * this function does the opposite of descendingOrder()
 */
function ascendingOrder(){
    let highScores = [];
    let namesList = [];

    let header = document.getElementById("h2header");
    header.addEventListener("click", (e)=>{
      document.querySelector('#Score').textContent = undefined;
      document.querySelector('#playerName').textContent = undefined;
      if (localStorage.length!=0){
        highScores = (JSON.parse(localStorage.getItem(localStorage.key(0))));
        namesList = (JSON.parse(localStorage.getItem(localStorage.key(1))));
    }
      descendingOrder(highScores,namesList);
      highScores.reverse();
      namesList.reverse();
      createHighScore(highScores, namesList);
      });
};

/**
 * this function displays a message containing the percentage of their guesses after someone presses the submit guesses button.
 */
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

/**
 * this function gives the percentage guessed by the player (note that if a player chooses cells that do not correspond to the given colour to guess, they will be penalized)
 * @return {int} percentage guessed by the player
 */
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

/**
 * this function sends new data to the localStorage (replaces completely)
 * @param {*} highScores the array of high scores which will get sent to the localStorage 
 * @param {*} namesList the array of names associated with the high scores which will also get sent to the localStorage
 */
function replaceLocalStorage(highScores, namesList){
  localStorage.clear();
  localStorage.setItem("highScores", JSON.stringify(highScores));
  localStorage.setItem("namesList", JSON.stringify(namesList));
}

/**
 * this function clears the localStorage from previous data (high scores and names), and resets the score board
 */
function clearScores(){
  document.getElementById("clear").addEventListener("click", (e)=>{
    localStorage.clear();
    document.querySelector('#Score').textContent = undefined;
    document.querySelector('#playerName').textContent = undefined;
  })
}

/**
 * this function creates the elements in the score board with the names and their high scores
 * @param {*} highScores the array of high scores needed to add them to the score board
 * @param {*} namesList the array of names needed to add them to the score board
 */
function createHighScore(highScores, namesList){
  for (let i = 0; i < highScores.length; i++){
    let paragraph = document.createElement("p");
    let paragraph2 = document.createElement("p");
    let scores = document.getElementById("Score");
    let names = document.getElementById("playerName");
    paragraph.innerText = highScores[i];
    scores.appendChild(paragraph);
    paragraph2.innerText = namesList[i];
    names.appendChild(paragraph2);
 }
}