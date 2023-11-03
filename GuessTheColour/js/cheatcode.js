"use strict";
/**
 * this function displays the cheatcode when shift + c keys are pressed
 */
function cheatcode(event) 
{
  if (event.shiftKey && event.keyCode == 67) 
  {
  let allCells = document.querySelectorAll('.cheatCode');
  allCells.forEach((e) => 
  {
    e.style.visibility = 'visible'; // if shift + c keys are pressed, cheatcode turns visible
  })
  }
  else 
  {
    let allCells = document.querySelectorAll('.cheatCode');
  allCells.forEach((e) => 
  {
    e.style.visibility = 'hidden'; // if not, they turn hidden
  })
  }
}