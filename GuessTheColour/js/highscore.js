"use strict";

function getScore(numCorrect, numSelected, boardSize, difficulty) 
  {
    const percent = (2 * numCorrect - numSelected) / (boardSize * boardSize);
    return Math.floor(percent * 100 * boardSize * (difficulty + 1));
  }