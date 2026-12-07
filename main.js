import Character from "./character";
import Screen from "./screen";
import Button from "./button";
import Score from "./score";
import Platform from "./platform";

//font
let gameFont;

//image variables
let cloud1;
let cloud2;
let cloud3;
let grass;
let button;
let startButton;
let cube;

//game state
let gameState = "start";

//create the character
const gameCharacter = new Character(100, 370, 40, 40);

//create the screen
const gameScreen = new Screen();

//create the score
const gameScore = new Score();

// create the platforms
const gamePlatforms = [
    new Platform(100, 300, 3, "normal"),
    new Platform(300, 250, 1, "moving"),
    new Platform(720, 200, 2, "breaking"),
    new Platform(720, 300, 1, "breaking"),
];

//load game assets
function preload() {
    cloud1 = loadImage('assets/cloud1.png');
    cloud2 = loadImage('assets/cloud2.png');
    cloud3 = loadImage('assets/cloud3.png');
    grass = loadImage('assets/grassMid.png');
    button = loadImage('assets/play-button.png');
    gameFont = loadFont('assets/Potato_sans-Black.otf');
    cube = loadImage('assets/gd-cube.png');
}

//create the game canvas
function setup() {
    createCanvas(800, 450);
    startButton = new Button (button, 340, 200, 120, 50);
}

function draw() {

    //draw the background
    background('skyblue');

    //draw the clouds
    image(cloud1, 50, 40, 120, 60);
    image(cloud2, 300, 80, 150, 75);
    image(cloud3, 600, 30, 130, 65);

    //repeat grass tiles across the canvas
    for (let x = 0; x < width; x += 40) {
        image(grass, x, 410, 40, 40);
    }

    //start screen
    if (gameState === "start"){
        gameScreen.startScreen(gameFont);
        startButton.draw();
    }

    //playing screen
    if (gameState === "playing") {

        //save old position
        let oldX = gameCharacter.xPos;

        //move the character
        gameCharacter.move();

        //update score
        gameScore.update(oldX, gameCharacter.xPos);

        //falling
        gameCharacter.falling(gamePlatforms);

        // draw the platforms
        for (let i = 0; i < gamePlatforms.length; i++) {
            gamePlatforms[i].movePlatform();
            gamePlatforms[i].draw();
        }

        //draw the character
        gameCharacter.draw(cube);
        gameScore.draw(gameFont);
    }
}

function mouseClicked() {
    if (gameState === "start" && startButton.isHovered()) {
        gameState = "playing";
    }
}