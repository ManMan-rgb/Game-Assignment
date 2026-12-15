export default class Character {

    //set the character's position and size
    constructor(x, y, width, height) {
        this.xPos = x;
        this.yPos = y;

        //save the starting position
        this.startX = x;
        this.startY = y;

        this.width = width;
        this.height = height;

        //movement speed and gravity
        this.xSpeed = 5;
        this.ySpeed = 0;
        this.gravity = 0.8;
    }

    //reset the character to its starting position
    reset() {
        this.xPos = this.startX;
        this.yPos = this.startY;
        this.ySpeed = 0;
    }

    //draw the character image
    draw(cube) {
        image(cube, this.xPos, this.yPos, this.width, this.height);
    }

    //handle horizontal movement
    move() {

        //move left with A or left arrow
        if (keyIsDown(65) || keyIsDown(LEFT_ARROW)) {
            this.xPos -= this.xSpeed;
        }

        //move right with D or right arrow
        if (keyIsDown(68) || keyIsDown(RIGHT_ARROW)) {
            this.xPos += this.xSpeed;
        }

        //prevent the character from moving past the left boundary
        if (this.xPos < 0) {
            this.xPos = 0;
        }
    }

    //handle gravity and collisions
    falling(platforms) {

        //save the previous vertical position
        let previousY = this.yPos;

        //apply gravity and update the vertical position
        this.ySpeed += this.gravity;
        this.yPos += this.ySpeed;

        //loop through all platforms
        for (let i = 0; i < platforms.length; i++) {

            //check if the character lands on a platform from above
            if (platforms[i].isBroken === false &&
                this.ySpeed > 0 &&
                previousY + this.height <= platforms[i].y &&
                this.yPos + this.height >= platforms[i].y &&
                this.xPos + this.width > platforms[i].x &&
                this.xPos < platforms[i].x + platforms[i].width) {

                //place the character on top of the platform
                this.yPos = platforms[i].y - this.height;

                //jump automatically
                this.jump();

                //break the platform if it is a breaking platform
                if (platforms[i].type === "breaking") {
                    platforms[i].isBroken = true;
                }

                //stop checking after a collision
                break;
            }
        }

        //check collision with the grass
        if (this.yPos + this.height >= 410) {

            //place the character on the grass
            this.yPos = 410 - this.height;

            //jump automatically
            this.jump();
        }
    }

    //negative vertical speed moves the character upwards
    jump() {
        this.ySpeed = -15;
    }

}