export default class Platform {

    //create the platform
    constructor(x, y, blockCount, type) {

        //platform position
        this.x = x;
        this.y = y;

        //size and number of blocks
        this.blockWidth = 40;
        this.blockCount = blockCount;

        //total platform size
        this.width = blockCount * this.blockWidth;
        this.height = 20;

        //platform type and broken state
        this.type = type;
        this.isBroken = false;

        //moving platform settings
        this.xStart = x;
        this.xSpeed = 2;
        this.xDistance = 60;
    }

    //move the platform
    movePlatform() {

        //only blue platforms can move
        if (this.type === "moving") {

            //update the horizontal position
            this.x += this.xSpeed;

            //reverse direction at the end of the movement range
            if (this.x >= this.xStart + this.xDistance || this.x <= this.xStart) {
                this.xSpeed *= -1;
            }
        }
    }

    //draw the platform
    draw() {

        //don't draw broken platforms
        if (this.isBroken) {
            return;
        }

        noStroke();

        //platform colors
        let topColor;
        let bottomColor;

        //green normal platform
        if (this.type === "normal") {
            topColor = '#79c34f';
            bottomColor = '#cf8e51';
        }

        //blue moving platform
        if (this.type === "moving") {
            topColor = '#4da6ff';
            bottomColor = '#2864a5';
        }

        //red breaking platform
        if (this.type === "breaking") {
            topColor = '#ff0000';
            bottomColor = '#a83232';
        }

        //loop through each platform block
        for (let i = 0; i < this.blockCount; i++) {

            //calculate the position of each block
            let blockX = this.x + i * this.blockWidth;

            //draw the top part
            fill(topColor);
            rect(blockX, this.y, this.blockWidth, 8);

            //draw the bottom part
            fill(bottomColor);
            rect(blockX, this.y + 8, this.blockWidth, 12);
        }

        //draw the dark platform outline
        noFill();
        stroke('#101b35');
        strokeWeight(3);
        rect(this.x, this.y, this.width, this.height, 3);

        noStroke();
    }
}