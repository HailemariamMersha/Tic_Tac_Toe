# Tic Tac Toe Game Project

## Overview

This project implements a command-line Tic Tac Toe game with player vs. computer gameplay. The game can be configured with custom board states and computer moves through JSON configuration files.

## Project Structure

```
src/
└── tic-tac-toe.js    - Core Tic Tac Toe game logic

app.js                - Main application entry point
test/                 - Test files
testWidthFive.json    - Example configuration file
```

## Features

- **Interactive Gameplay**: Play Tic Tac Toe against the computer in the terminal
- **Configurable**: Load custom game states and pre-determined computer moves from JSON
- **Default Mode**: Play with default configuration (3x3 board, player = X, computer = O)

## Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies (if any):
```bash
npm install
```

## Running the Project

### Play Default Game
To start a game with default settings:
```bash
node app.js
```

### Play with Custom Configuration
To load a custom configuration from a JSON file:
```bash
node app.js path/to/config.json
```

## Configuration File Format

The configuration JSON file should contain:
```json
{
  "board": "         ",
  "playerLetter": "X",
  "computerLetter": "O",
  "computerMoves": []
}
```

- **board**: String representing the 9 squares of the board (spaces for empty)
- **playerLetter**: Letter used for player (typically "X")
- **computerLetter**: Letter used for computer (typically "O")
- **computerMoves**: Array of pre-determined moves for the computer

## How to Play

1. Run the application
2. Follow the on-screen prompts
3. Enter your move when prompted
4. Play until someone wins or the board is full

## License

ISC