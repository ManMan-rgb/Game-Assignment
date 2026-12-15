export default class Platform {

    // create the platform
    constructor(x, y, blockCount, type) {

        this.x = x;
        this.y = y;

        this.blockWidth = 40;
        this.blockCount = blockCount;

        this.width = blockCount * this.blockWidth;
        this.height = 20;

        this.type = type;
        this.isBroken = false;

        this.xStart = x;
        this.xSpeed = 2;
        this.xDistance = 60;

    }

    //move the platform
    movePlatform() {

        if (this.type === "moving") {

            this.x += this.xSpeed;

            // reverse direction if the platform is at the end of its range
            if (this.x >= this.xStart + this.xDistance || this.x <= this.xStart) {
                
                this.xSpeed *= -1;
            }

        }

    }

    // draw the platform
    draw() {

        // don't draw the broken platform
        if (this.isBroken) {
            return;
        }

        noStroke();

        // choose the corresponding platform color
        let topColor; 
        let bottomColor;

        if (this.type === "normal") {

            topColor = '#79c34f';
            bottomColor = '#cf8e51';

        }

        if (this.type === "moving") {

            topColor = '#4da6ff';
            bottomColor = '#2864a5';

        }

        if (this.type === "breaking") {

            topColor = '#ff0000';
            bottomColor = '#a83232';

        }

        // draw each platform block
        for (let i = 0; i < this.blockCount; i++) {

            let blockX = this.x + i * this.blockWidth;

            // top
            fill(topColor);
            rect(blockX, this.y, this.blockWidth, 8);

            // bottom
            fill(bottomColor);
            rect(blockX, this.y + 8, this.blockWidth, 12);

        }

        //dark platform outline
        noFill();
        stroke('#101b35');
        strokeWeight(3);
        rect(this.x, this.y, this.width, this.height, 3);

        noStroke();

    }

}