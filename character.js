export default class Character {

    //set the character's position and size
    constructor(x, y, width, height){
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
        this.speed = 5;
    }

    //draw the character
    draw() {
        noStroke();
        fill('red');
        rect(this.xPos, this.yPos, this.width, this.height);
    }

    //move the character
    move() {
        if (keyIsDown(65) || keyIsDown(LEFT_ARROW)) {
            this.xPos -= this.speed;
        }
        if (keyIsDown(68) || keyIsDown(RIGHT_ARROW)) {
            this.xPos += this.speed;
        }
    }
}
