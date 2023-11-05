"use strict";

/**
 * this function enables the start game button once the player has put valid values in the game setup form
 */
function setup() 
{
  let button = document.getElementById('startgame');
  const playername = document.getElementById('playername').value;
  const size = document.getElementById('size').value;

  if (size >= 3 && size <= 7 && playername.length >= 5 && /[A-Za-z0-9\s]+/.test(playername))  
  {
    button.disabled = false; // if size & player name are valid, start game button is enabled
  }
  else 
  {
    button.disabled = true; // if they aren't, start game button is disabled
  }
}

/**
 * this function ends the game once submit guesses has been pressed. It reverts the game back to its original state and displays the completion message.
 */
function endgame() 
{
  document.getElementById('startgame').disabled = false;
  document.getElementById("playername").disabled = false;
  document.getElementById("size").disabled = false;
  document.getElementById("color").disabled = false;
  document.getElementById("difficulty").disabled = false;
  sendScore();
  completion();
  document.getElementById('gameboard').textContent = undefined;
}

/**
 * this function changes the colour of the start game button depending on the colour chosen in the setup
 */
function changeColour() 
{
  document.getElementById('color').addEventListener('change', changeColour);
  document.getElementById('startgame').style.backgroundColor = document.getElementById('color').value;
}