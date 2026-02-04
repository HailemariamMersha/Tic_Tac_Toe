// app.js
import * as tic from './src/tic-tac-toe.js';
import { readFile} from 'fs';
import { question } from 'readline-sync';
let config;
let board;
if (!process.argv[2]){

    // use default config
   // 3 * 3 board
   // no moves for computer
   //player = "X", computer = "O"
   // 3*3 board
   config= {
     board : "         ",
    "playerLetter": "X",
    "computerLetter": "O",
    "computerMoves": []
    }
    console.log("Player is X, Computer is O")
    game(config)
}
else
{
    //parse the config file
    readFile(process.argv[2], (err, data) => {
        if (err) {
            console.error("Configuration file not found!", err);
            return;
        }
        config = JSON.parse(data);
        console.log("Computer will make the following moves: ", config.computerMoves)
        console.log("Player is " + config.playerLetter + ", Computer is "+ config.computerLetter)
        game(config)
    });
}


// showing the board
// showing scripted moves of the computer
//console.log("The computer will make the following moves: ", typeof(config.computerMoves))

// printing the board


function printBoard(board) {
    let n = Math.sqrt(board.length)
    let numStr ="   "
    for (let num = 1; num <= n; num++)
    {
        numStr +=   ` ${num}  `
    }
    console.log(numStr)
  const rowLine = "+---".repeat(n) + "+";
  for (let i = 0; i < n; i++) {
    console.log("  " + rowLine);
    let rowStr = "";
    for (let c = 0; c < n; c++) {
      rowStr += `| ${board[i * n + c]} `;
    }
    console.log(String.fromCharCode(i+65) +" " + rowStr + "|");
  }
  console.log(". "+rowLine);
}
function game(config){
    let gameOver = false
    board = tic.boardFromString(config.board)
    //const n = Math.sqrt(board.length);
    let player = config.playerLetter;
    while (!gameOver) {
        printBoard(board);
        // player as X goes first
        // if there is a config file
        let answer;
        do{
            if(player === "X"){ // ask input only for player 
            answer = question('What is your next move?\n')
            //console.log(answer);
            }
            if(!tic.algebraicToRowCol(answer) || !tic.isValidMove(board,answer)){ // show error for invalid input
                console.log("Your move must be in a  format, and it must specify an existing empty cell!")
            }
            
        }
        while(!tic.algebraicToRowCol(answer) || !tic.isValidMove(board, answer) ) //keep asking if invalid input 

        if (player === "X"){ // if player
            board = tic.placeLetter(board, player, answer)
            player = "O"
            printBoard(board)
            
        }
        //Check game conditions in after player makes a move
        if(tic.getWinner(board)){
            //printBoard(board)
            if(tic.getWinner(board) === "X"){
                console.log("Player Won!!!")
            }else
            {
                 console.log("Computer Won!!!")
            }
            gameOver = true;
            break
        }else if(tic.isBoardFull(board)){
            //printBoard(board)
            console.log("It is a draw!")
            gameOver = true
            break
         }
        // for computer 
        question('Press <ENTER> to show computer\'s move...')
        if(config.computerMoves.length === 0) // no config file
            {
            let index = board.indexOf(" ") // pick the first empty cell
            board[index] = "O" 
            player = "X"
        }
        else{ 
            board = tic.placeLetter(board,"O", config.computerMoves.shift())
            player = "X"
        }
        //check game condition right after computer makes a move
        if(tic.getWinner(board)){
            printBoard(board)
            if(tic.getWinner(board) === "X"){
                console.log("Player Won!!!")
            }else
            {
                 console.log("Computer Won!!!")
            }
            gameOver = true;
        }else if(tic.isBoardFull(board)){
            printBoard(board)
            console.log("It is a draw!")
            gameOver = true
         }
}
}



