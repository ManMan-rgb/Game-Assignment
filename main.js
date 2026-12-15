import Character from "./character";
import Screen from "./screen";
import Button from "./button";
import Score from "./score";
import Platform from "./platform";
import Timer from "./timer";

//font
let gameFont;

//image variables
let cloud1;
let cloud2;
let cloud3;
let grass;
let plant;
let spikes;
let rock;
let cube;
let startButton;
let restartButton;

//game state
let gameState = "gameover";

//horizontal scrolling camera
let cameraX = 0;

//create the character
const gameCharacter = new Character(100, 370, 40, 40);

//create the screen
const gameScreen = new Screen();

//create the score
const gameScore = new Score();

//create the timer
const gameTimer = new Timer();

// create the platforms
const gamePlatforms = [
    new Platform(100, 300, 3, "normal"),
    new Platform(300, 250, 1, "moving"),
    new Platform(720, 200, 2, "breaking"),
    new Platform(720, 300, 1, "breaking"),
];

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

//create the game canvas
function setup() {
    createCanvas(800, 450);
    startButton = new Button (280, 235, 240, 70);
    restartButton = new Button(265, 290, 270, 55, "RESTART");
}

function draw() {

    //draw the background
    background('skyblue');

    //repeat the clouds
    let cloudX = (cameraX * 0.2) % width;

    //draw the clouds
    for (let x = -cloudX; x < width; x += width) {
        image(cloud1, x + 50, 40, 120, 60);
        image(cloud2, x + 340, 5, 120, 55);
        image(cloud3, x + 600, 30, 130, 65);
    }

    //repeat grass tiles across the canvas
    for (let x = 0; x < width; x += 40) {
        image(grass, x, 410, 40, 40);
    }

    //start screen
    if (gameState === "start"){
        gameScreen.startScreen(gameFont, cube);
        startButton.draw();
    }

    //game over screen
    if (gameState === "gameover") {
        gameScreen.gameOverScreen(gameFont, cube, plant, rock, spikes);
        restartButton.draw();
    }

    //playing screen
    if (gameState === "playing") {

        //save old position
        let oldX = gameCharacter.xPos;

        //move the character
        gameCharacter.move();

        //follow the character horizontally
        cameraX = max(0, gameCharacter.xPos - width / 2);

        //update score
        gameScore.update(oldX, gameCharacter.xPos);

        //falling
        gameCharacter.falling(gamePlatforms);

        //generate new platforms
        if (nextPlatformX < cameraX + width) {
            //choose a random height
            let platformY = random(250, 350);

            //choose random platform type
            let platformType = random(["normal", "moving", "breaking"]);

            gamePlatforms.push(new Platform(nextPlatformX, platformY, 3, platformType));
            nextPlatformX += 200;
        }

        // scroll the world horizontally
        push();
        translate(-cameraX, 0);

        //first decoration group
        image(plant, 20, 360, 50, 50);
        image(plant, 45, 380, 30, 30);
        image(rock, 70, 375, 35, 35);

        //triple spikes
        image(spikes, 220, 360, 50, 50);
        image(spikes, 250, 360, 50, 50);
        image(spikes, 280, 360, 50, 50);

        //second decoration group
        image(plant, 315, 380, 30, 30);
        image(plant, 340, 360, 50, 50);
        image(rock, 375, 375, 35, 35);

        //double spikes
        image(spikes, 520, 360, 50, 50);
        image(spikes, 550, 360, 50, 50);

        //third decoration group
        image(rock, 690, 375, 35, 35);
        image(plant, 725, 360, 50, 50);
        image(plant, 755, 380, 30, 30);

        // draw the platforms
        for (let i = 0; i < gamePlatforms.length; i++) {
            gamePlatforms[i].movePlatform();
            gamePlatforms[i].draw();
        }

        //draw the character
        gameCharacter.draw(cube);
        pop();
        gameScore.draw(gameFont);
        gameTimer.draw(gameFont);
    }
}

function mouseClicked() {

    if (gameState === "start" && startButton.isHovered()) {
        gameState = "playing";
        gameTimer.start();
    }

    else if (gameState === "gameover" && restartButton.isHovered()) {
        gameState = "start";
    }
}