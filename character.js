export default class Character {

    //set the character's position and size
    constructor(x, y, width, height) {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
        this.xSpeed = 5;
        this.ySpeed = 0;
        this.gravity = 0.5;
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
            this.xPos -= this.xSpeed;
        }
        if (keyIsDown(68) || keyIsDown(RIGHT_ARROW)) {
            this.xPos += this.xSpeed;
        }

        //left canvas boundary
        if (this.xPos < 0) {
            this.xPos = 0;
        }

        //right canvas boundary
        if (this.xPos + this.width > 800) {
            this.xPos = 800 - this.width;
        }
    }

    //falling & platforms
    falling(platforms) {

    // save the previous position
    let previousY = this.yPos;

    // apply gravity
    this.ySpeed += this.gravity;
    this.yPos += this.ySpeed;

    // check collision with platforms
    for (let i = 0; i < platforms.length; i++) {

        if (
            this.ySpeed > 0 &&
            previousY + this.height <= platforms[i].y &&
            this.yPos + this.height >= platforms[i].y &&
            this.xPos + this.width > platforms[i].x &&
            this.xPos < platforms[i].x + platforms[i].width
        ) {

            this.yPos = platforms[i].y - this.height;
            this.jump();

            break;

        }

    }

    // collision with the grass
    if (this.yPos + this.height >= 410) {

        this.yPos = 410 - this.height;
        this.jump();

    }

    }

    //automatic jump
    jump() {
        this.ySpeed = -12;
    }

}
