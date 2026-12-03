export default class Score {

    constructor() {
        this.score = 0;
        this.distance = 0;
    }

    update(oldX, newX) {
        if (newX > oldX) {
            this.distance += newX - oldX;
        }
        if (this.distance >= 20) {
            this.score += 15;
            this.distance -= 20;
        }
    }

    draw(gameFont) {
        textFont(gameFont);
        textSize(24);
        textAlign(LEFT, TOP);
        fill('white');
        text("score: " + this.score, 20, 20);
    }
   
}