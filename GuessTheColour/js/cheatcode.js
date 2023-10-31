"use strict";
function cheatcode() 
{
  let allCells = document.querySelectorAll('.cheatCode');

  allCells.forEach((e) => 
  {
    e.style.visibility = 'visible';
  })
}