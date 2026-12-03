
export default class Platform {

    // create the platform
    constructor(x, y, blockCount) {

        this.x = x;
        this.y = y;

        this.blockWidth = 40;
        this.blockCount = blockCount;

        this.width = blockCount * this.blockWidth;
        this.height = 20;

    }

    // draw the platform
    draw() {

        noStroke();

        // draw each block
        for (let i = 0; i < this.blockCount; i++) {

            let blockX = this.x + i * this.blockWidth;

            // green top
            fill('#79c34f');
            rect(blockX, this.y, this.blockWidth, 8);

            // brown dirt
            fill('#cf8e51');
            rect(blockX, this.y + 8, this.blockWidth, 12);

        }

    }

}