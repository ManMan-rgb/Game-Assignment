export default class Spike {

    //set the spike position and size
    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    //draw the spike image
    draw(spikes) {
        image(spikes, this.x, this.y, this.width, this.height);
    }

    //check collision with the character
    checkCollision(character) {
        return (
            //check horizontal overlap
            character.xPos + character.width > this.x &&
            character.xPos < this.x + this.width &&

            //check vertical overlap
            character.yPos + character.height > this.y &&
            character.yPos < this.y + this.height
        );
    }
}