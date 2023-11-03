"use strict";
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
function endgame() 
{
  document.getElementById('startgame').disabled = false;
  completion();
  document.getElementById('gameboard').textContent = undefined;
}

function changeColour() 
{
  document.getElementById('startgame').style.backgroundColor = document.getElementById('color').value;
}