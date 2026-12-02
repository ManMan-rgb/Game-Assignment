import Character from "./character";

let cloud1;
let cloud2;
let cloud3;
let grass;

const gameCharacter = new Character(100, 370, 40, 40);

function preload() {
    cloud1 = loadImage('assets/cloud1.png');
    cloud2 = loadImage('assets/cloud2.png');
    cloud3 = loadImage('assets/cloud3.png');
    grass = loadImage('assets/grassMid.png');
}

function setup() {
    createCanvas(800, 450);
}

function draw() {

    //bg
    background('skyblue');

    //clouds
    image(cloud1, 50, 40, 120, 60);
    image(cloud2, 300, 80, 150, 75);
    image(cloud3, 600, 30, 130, 65);

    //grass
    for (let x = 0; x < width; x += 40) {
    image(grass, x, 410, 40, 40);
    }

    //character
    gameCharacter.draw();
}