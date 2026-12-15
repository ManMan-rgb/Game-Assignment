export default class Character {

    //set the character's position and size
    constructor(x, y, width, height) {
        this.xPos = x;
        this.yPos = y;
        this.startX = x;
        this.startY = y;
        this.width = width;
        this.height = height;
        this.xSpeed = 5;
        this.ySpeed = 0;
        this.gravity = 0.5;
    }

    //reset the character
    reset() {
        this.xPos = this.startX;
        this.yPos = this.startY;
        this.ySpeed = 0;
    }

    //draw the character
    draw(cube) {
        image(cube, this.xPos, this.yPos, this.width, this.height);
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
                platforms[i].isBroken === false &&
                this.ySpeed > 0 &&
                previousY + this.height <= platforms[i].y &&
                this.yPos + this.height >= platforms[i].y &&
                this.xPos + this.width > platforms[i].x &&
                this.xPos < platforms[i].x + platforms[i].width
            ) {

                // collision detected, set the character's position to the top of the platform
                this.yPos = platforms[i].y - this.height;
                this.jump();

                // if the platform is type "breaking", mark it as broken
                if (platforms[i].type === "breaking") {
                    
                    platforms[i].isBroken = true;
                    
                }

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
