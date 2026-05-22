const gameBoard = document.getElementById("gameBoard");
const ctx = gameBoard.getContext("2d");

const boardWidth = gameBoard.width;
const boardHeight = gameBoard.height;

const boxSize = 25;

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);

window.addEventListener("keydown", changeDirection);

let running = false;
let gameLoop;

let xVelocity = boxSize;
let yVelocity = 0;

let foodX;
let foodY;

let snake = [];

resetGame();
clearBoard();
drawFood();
drawSnake();

function resetGame(){

    xVelocity = boxSize;
    yVelocity = 0;

    snake = [
        { x: boxSize * 4, y: 0 },
        { x: boxSize * 3, y: 0 },
        { x: boxSize * 2, y: 0 },
        { x: boxSize, y: 0 },
        { x: 0, y: 0 }
    ];

    createFood();
}

function startGame(){

    if(running){
        return;
    }

    running = true;
    nextTick();
}

function restartGame(){

    clearTimeout(gameLoop);

    running = false;

    resetGame();

    clearBoard();
    drawFood();
    drawSnake();

    running = true;

    nextTick();
}

function nextTick(){

    if(running){

        gameLoop = setTimeout(() => {

            clearBoard();
            drawFood();
            moveSnake();
            drawSnake();
            checkGameOver();

            nextTick();

        }, 100);

    }
    else{
        displayGameOver();
    }
}

function clearBoard(){

    ctx.fillStyle = "lightgreen";
    ctx.fillRect(0, 0, boardWidth, boardHeight);
}

function createFood(){

    function randomFood(min, max){

        const randNum =
        Math.round((Math.random() * (max - min) + min) / boxSize) * boxSize;

        return randNum;
    }

    foodX = randomFood(0, boardWidth - boxSize);
    foodY = randomFood(0, boardHeight - boxSize);
}

function drawFood(){

    ctx.fillStyle = "red";
    ctx.fillRect(foodX, foodY, boxSize, boxSize);
}

function moveSnake(){

    const head = {
        x: snake[0].x + xVelocity,
        y: snake[0].y + yVelocity
    };

    snake.unshift(head);

    if(snake[0].x == foodX && snake[0].y == foodY){

        createFood();
    }
    else{
        snake.pop();
    }
}

function drawSnake(){

    ctx.fillStyle = "black";

    snake.forEach(part => {

        ctx.fillRect(part.x, part.y, boxSize, boxSize);

    });
}

function changeDirection(event){

    const keyPressed = event.key;

    const goingUp = (yVelocity == -boxSize);
    const goingDown = (yVelocity == boxSize);
    const goingRight = (xVelocity == boxSize);
    const goingLeft = (xVelocity == -boxSize);

    switch(true){

        case(keyPressed == "ArrowUp" && !goingDown):

            xVelocity = 0;
            yVelocity = -boxSize;
            break;

        case(keyPressed == "ArrowDown" && !goingUp):

            xVelocity = 0;
            yVelocity = boxSize;
            break;

        case(keyPressed == "ArrowLeft" && !goingRight):

            xVelocity = -boxSize;
            yVelocity = 0;
            break;

        case(keyPressed == "ArrowRight" && !goingLeft):

            xVelocity = boxSize;
            yVelocity = 0;
            break;
    }
}

function checkGameOver(){

    switch(true){

        case(snake[0].x < 0):
            running = false;
            break;

        case(snake[0].x >= boardWidth):
            running = false;
            break;

        case(snake[0].y < 0):
            running = false;
            break;

        case(snake[0].y >= boardHeight):
            running = false;
            break;
    }

    for(let i = 1; i < snake.length; i++){

        if(snake[i].x == snake[0].x &&
           snake[i].y == snake[0].y){

            running = false;
        }
    }
}

function displayGameOver(){

    ctx.font = "50px Arial";
    ctx.fillStyle = "white";
    ctx.textAlign = "center";

    ctx.fillText("GAME OVER", boardWidth / 2, boardHeight / 2);
}