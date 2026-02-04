// tic-tac-toe.js
// functions to implement:
/**
 1, boardFromString(s) take a string of X's, O's and spaces and return a board array
 * - 'X O  X O ' becomes ['X', ' ', 'O', ' ', ' ', 'X', ' ', 'O', ' ']
 * - '         ' becomes [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ']
 * as long as the string has a length that is a perfect square 
 2,rowColToIndex(board,row,col) 
 return the index in the board array for the given row and column
  index = row * math.sqrt(board.length) + col
3, indexToRowCol(board, i)
given the board and an index i, return the row and column as an object {row,col}
 */
function boardFromString(s){
  let n = Math.sqrt(s.length) //checking if it is square
  if (!Number.isInteger(n)){
    return null;
  }
  for (let i = 0; i < s.length; i++){
    if(s[i] !== "X" && s[i] !== "O" && s[i] !== " ") //I am assuming it is case sensitive 
      return null
  }
  return s.split("")
}
function rowColToIndex(board,row,col) {
  let index = row * Math.sqrt(board.length) + col // this is how I calculate the index
  return index;
}
function indexToRowCol(board, i){
  let n = Math.sqrt(board.length)
  for (let r=0; r< n; r++){
    for (let c=0; c<n; c++){
      if(n*r + c === i) // I am checking checking valid combinations of r and c until I find one that holds
        return {"row":r, "col":c}
    }
  }
}
function setBoardCell(board, letter, row, col){
  let index = rowColToIndex(board, row, col)
  let newBoard = board.slice() //I don't really understand why we need slice here but I am doing it as instructed
  newBoard[index] = letter
  return newBoard
}
function algebraicToRowCol(algebraicNotation){
  if (!/^[A-Z0-9]+$/.test(algebraicNotation) || algebraicNotation.length <= 1 || Number.isInteger(algebraicNotation))
  {
    return undefined
  }
  let col = algebraicNotation.slice(1)
  if(isNaN(col)) // if chars after the first one aren't numbers we stop
  {
    return undefined
  }
  else{
    col = Number(col) - 1 // because index starts at 0
    if(col > 25)//      we are told to assume till 26 or rows can only go til 26
      return undefined 
  }
  const regex = /[A-Z]/g;
  let row = algebraicNotation[0].match(regex)
  if (row === null)
  {
    return undefined
  }
  else 
  {
    row = row.toString().charCodeAt(0) - 65 // I first convert the array to string then using its ASCII to number
  }
  return {"row":row, "col": col}
}

function placeLetter(board, letter, algebraicNotation){
 const coord = algebraicToRowCol(algebraicNotation)
 const newBoard = setBoardCell(board, letter, coord.row, coord.col)// I reused SetBoardCell after finding col and row from the algebraicNotation
 return newBoard
}
function getWinner(board)
{
  //checking every row
  const n = Math.sqrt(board.length) //number of rows or columns 
  for (let i =0; i< board.length; i+=n){
   let row = board.slice(i,n + i) // this gives me every row as a new array
   //console.log("rows " ,row)
   if(row.includes("X") && !row.includes("O") && !row.includes(" "))
    {return "X"}
   else if(row.includes("O") && !row.includes("X") && !row.includes(" "))
    {return "O"}
  }
  //checking every column, where n is the number of columns or rows
  for (let c = 0; c < n; c++){ 
    let col = []
    for(let i = 0; i< board.length; i++)
    {
      if(i % n === c) // finding the elements that belong to the same column using the modulo operator
        col.push(board[i]) 
    }
      //console.log("cols ", col)
      if(col.includes("X") && !col.includes("O") && !col.includes(" "))
        {return "X"}
      else if(col.includes("O") && !col.includes("X") && !col.includes(" "))
        {return "O"} // check that column is a winner
  }
  //check the two diagonals
  let diagonal1 = []
  for (let i = 0; i< n; i++){
      {diagonal1.push(board[i*n + i])}// filters out the diagonal element the goes from top left to bottom right
  }
    //console.log("D1: ", diagonal1)
    if(diagonal1.includes("X") && !diagonal1.includes("O") && !diagonal1.includes(" ") )
      
      {return "X"}
    else if(diagonal1.includes("O") && !diagonal1.includes("X") && !diagonal1.includes(" "))
      {return "O"}
    // check the diagonal
    // same thing for the second diagonal
  let diagonal2 = []
  for(let i = 1; i < n+1; i++){
      diagonal2.push(board[i*n - i])
    }
     // console.log("D2: ", diagonal2)
      if(diagonal2.includes("X") && !diagonal2.includes("O") && !diagonal2.includes(" "))
        {return "X"}
     else if(diagonal2.includes("O") && !diagonal2.includes("X") && !diagonal2.includes(" "))
       {return "O"}
return undefined // if we don't get a winner 
}

function isBoardFull(board){
  return !board.some((element) => element === " " ) //  for-loop simplified
  
}
function isValidMove(board, algebraicNotation){
  let row = algebraicToRowCol(algebraicNotation).row
  let col = algebraicToRowCol(algebraicNotation).col
  let index =  rowColToIndex(board, row, col)
  if(board[index] === " "){
    return true
  }
  else {
    return false
  }
}


function repeat(initVal, length) {
  return Array(length).fill(initVal);
}

function generateBoard(rows, cols, initialValue) {
  const blankValue = initialValue || " ";
  return repeat(blankValue, rows * cols);
}

export {
  generateBoard, boardFromString, rowColToIndex, indexToRowCol, setBoardCell, algebraicToRowCol, placeLetter, getWinner, isBoardFull, isValidMove, repeat
}
