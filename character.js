export default class Character {

    constructor(x, y, width, height){
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
    }

    draw() {
        noStroke();
        fill('red');
        rect(this.xPos, this.yPos, this.width, this.height);
    }
}
