//Import game classes
import Character from "./character";
import Screen from "./screen";
import Button from "./button";
import Score from "./score";
import Platform from "./platform";
import Timer from "./timer";
import Spike from "./spike";

//game assets
let gameFont;
let cloud1;
let cloud2;
let cloud3;
let grass;
let plant;
let spikes;
let rock;
let cube;

//game buttons
let startButton;
let restartButton;

//game state: start, playing or gameover
let gameState = "start";

//horizontal camera position
let cameraX = 0;

//create game objects
const gameCharacter = new Character(100, 370, 40, 40);
const gameScreen = new Screen();
const gameScore = new Score();
const gameTimer = new Timer();

//arrays for platforms and spikes
const gamePlatforms = [];
const gameSpikes = [];

//position of the next platform
let nextPlatformX = 850;

//load game assets
function preload() {
    cloud1 = loadImage('assets/cloud1.png');
    cloud2 = loadImage('assets/cloud2.png');
    cloud3 = loadImage('assets/cloud3.png');
    grass = loadImage('assets/grassMid.png');
    plant = loadImage('assets/plant.png');
    rock = loadImage('assets/rock.png');
    spikes = loadImage('assets/spikes.png');
    cube = loadImage('assets/gd-cube.png');
    gameFont = loadFont('assets/PressStart2P-Regular.ttf');
}

//create the game canvas and buttons
function setup() {
    createCanvas(800, 450);
    startButton = new Button(280, 235, 240, 70);
    restartButton = new Button(265, 290, 270, 55, "RESTART");
}

//runs every frame
function draw() {

    //draw the background
    background('skyblue');

    //move the clouds slower than the camera
    let cloudX = (cameraX * 0.2) % width;

    //repeat the clouds
    for (let x = -cloudX; x < width; x += width) {
        image(cloud1, x + 50, 40, 120, 60);
        image(cloud2, x + 340, 5, 120, 55);
        image(cloud3, x + 600, 30, 130, 65);
    }

    //repeat the grass tiles
    for (let x = 0; x < width; x += 40) {
        image(grass, x, 410, 40, 40);
    }

    //show the start screen
    if (gameState === "start") {
        gameScreen.startScreen(gameFont, cube);
        startButton.draw();
    }

    //show the game over screen
    if (gameState === "gameover") {
        gameScreen.gameOverScreen(gameFont, cube, plant, rock, spikes, gameScore.score, gameTimer.finalTime);
        restartButton.draw();
    }

    //run the game while playing
    if (gameState === "playing") {

        //move the character
        gameCharacter.move();

        //follow the character horizontally
        cameraX = max(0, gameCharacter.xPos - width / 2);

        //update the score based on character position
        gameScore.update(gameCharacter.xPos);

        //handle gravity and platform collisions
        gameCharacter.falling(gamePlatforms);

        //check collision with spikes
        for (let i = 0; i < gameSpikes.length; i++) {

            //stop the timer and end the game
            if (gameSpikes[i].checkCollision(gameCharacter)) {
                gameTimer.stop();
                gameState = "gameover";
                break;
            }
        }

        //generate new platforms and spikes
        if (nextPlatformX < cameraX + width) {

            //choose a random height and platform type
            let platformY = random(280, 350);
            let platformType = random(["normal", "moving", "breaking"]);

            //choose the platform size
            let blockCount = 3;

            if (platformType === "moving") {
                blockCount = 1;
            }

            if (platformType === "breaking") {
                blockCount = 2;
            }

            //add the new platform to the array
            gamePlatforms.push(new Platform(nextPlatformX, platformY, blockCount, platformType));

            //generate spikes under every new platform
            gameSpikes.push(new Spike(nextPlatformX + 10, 360, 50, 50));
            gameSpikes.push(new Spike(nextPlatformX + 60, 360, 50, 50));

            //move the next platform position 200 pixels forward
            nextPlatformX += 200;
        }

        //save the drawing coordinates
        push();

        //scroll the world horizontally
        translate(-cameraX, 0);

        //repeat ground decorations
        for (let x = 0; x < cameraX + width; x += 800) {

            //first decoration group
            image(plant, x + 20, 360, 50, 50);
            image(plant, x + 45, 380, 30, 30);
            image(rock, x + 70, 375, 35, 35);

            //second decoration group
            image(plant, x + 315, 380, 30, 30);
            image(plant, x + 340, 360, 50, 50);
            image(rock, x + 375, 375, 35, 35);

            //third decoration group
            image(rock, x + 690, 375, 35, 35);
            image(plant, x + 725, 360, 50, 50);
            image(plant, x + 755, 380, 30, 30);
        }

        //update and draw the platforms
        for (let i = 0; i < gamePlatforms.length; i++) {
            gamePlatforms[i].movePlatform();
            gamePlatforms[i].draw();
        }

        //draw the spikes
        for (let i = 0; i < gameSpikes.length; i++) {
            gameSpikes[i].draw(spikes);
        }

        //draw the character
        gameCharacter.draw(cube);

        //restore the drawing coordinates
        pop();

        //display the score and timer without scrolling
        gameScore.draw(gameFont);
        gameTimer.draw(gameFont);
    }
}

//reset the game
function resetGame() {

    //reset the character and score
    gameCharacter.reset();
    gameScore.reset();

    //reset the camera
    cameraX = 0;

    //remove old platforms
    gamePlatforms.length = 0;

    //restore the starting platforms
    gamePlatforms.push(
        new Platform(100, 300, 3, "normal"),
        new Platform(300, 250, 1, "moving"),
        new Platform(720, 200, 2, "breaking"),
        new Platform(720, 300, 1, "breaking")
    );

    //reset platform generation
    nextPlatformX = 850;

    //remove old spikes
    gameSpikes.length = 0;

    //restore the starting spikes
    gameSpikes.push(
        new Spike(220, 360, 50, 50),
        new Spike(270, 360, 50, 50),
        new Spike(520, 360, 50, 50),
        new Spike(570, 360, 50, 50)
    );

    //restart the timer
    gameTimer.start();

    //change the game state to playing
    gameState = "playing";
}

//handle mouse clicks
function mouseClicked() {

    //start the game when clicking PLAY
    if (gameState === "start" && startButton.isHovered()) {
        resetGame();
    }

    //restart the game when clicking RESTART
    else if (gameState === "gameover" && restartButton.isHovered()) {
        resetGame();
    }
}