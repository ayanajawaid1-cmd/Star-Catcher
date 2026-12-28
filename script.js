
let basketX = 325;
let basketY = 390;

let starX = 200;
let starY = 0;
let starSpeed = 3;

let score = 0;

let timeLeft = 60;
let gameOver = false;
let paused = false;
let startTime;

function setup() {
    let canvas = createCanvas(700, 450);
    canvas.parent("game-container");

    startTime = millis();
}

function draw() {
    // update the timer
    if (!paused && !gameOver) {
        timeLeft = max(0, 60 - floor((millis() - startTime) / 1000));
    }

    if (timeLeft === 0) {
        gameOver = true;
    }

    background("#25213d");

    // game over screen
    if (gameOver) {
        fill("#f8e9c8");
        textAlign(CENTER);
        textSize(40);
        text("GAME OVER", 350, 175);

        textSize(24);
        text("Final Score: " + score, 350, 225);

        fill("#d9a86c");
        rect(275, 260, 150, 45, 10);

        fill("#25213d");
        textSize(18);
        text("PLAY AGAIN", 350, 289);

        return;
    }

    // score
    fill("#f8e9c8");
    textAlign(LEFT);
    textSize(22);
    text("Score: " + score, 20, 35);

    // timer
    textAlign(RIGHT);
    text("Time: " + timeLeft, 680, 35);

    // pause button
    fill("#d9a86c");
    rect(625, 50, 55, 35, 8);

    fill("#25213d");
    textAlign(CENTER);
    textSize(25);

    if (paused) {
        text("▶", 652, 76);
    } else {
        text("Ⅱ", 652, 76);
    }

    // paused screen
    if (paused) {
        fill("#f8e9c8");
        textSize(40);
        text("PAUSED", 350, 190);

        textSize(18);
        text("Take a break!", 350, 230);

        return;
    }

    // draw the star
    fill("#ffe28a");
    textSize(32);
    text("★", starX, starY);

    starY += starSpeed;

    // draw the basket
    fill("#d9a86c");
    rect(basketX, basketY, 65, 25, 8);

    // move the basket
    if (keyIsDown(LEFT_ARROW)) {
        basketX -= 5;
    }

    if (keyIsDown(RIGHT_ARROW)) {
        basketX += 5;
    }

    // keep the basket inside the screen
    basketX = constrain(basketX, 0, 635);

    // catch the star
    if (
        starY >= basketY &&
        starY <= basketY + 25 &&
        starX >= basketX &&
        starX <= basketX + 65
    ) {
        score++;
        resetStar();
    }

    // if the star falls past the bottom
    if (starY > 450) {
        resetStar();
    }
}

function resetStar() {
    starY = 0;
    starX = random(20, 680);
}

function mousePressed() {

    // pause or resume
    if (
        !gameOver &&
        mouseX >= 625 &&
        mouseX <= 680 &&
        mouseY >= 50 &&
        mouseY <= 85
    ) {
        paused = !paused;

        if (!paused) {
            startTime = millis() - (60 - timeLeft) * 1000;
        }

        return;
    }

    // play again
    if (
        gameOver &&
        mouseX >= 275 &&
        mouseX <= 425 &&
        mouseY >= 260 &&
        mouseY <= 305
    ) {
        restartGame();
    }
}

function restartGame() {
    basketX = 325;

    starX = random(20, 680);
    starY = 0;
    starSpeed = 3;

    score = 0;
    timeLeft = 60;

    gameOver = false;
    paused = false;

    startTime = millis();
}
