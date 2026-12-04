export default class Score {

    constructor() {
        this.score = 0;
        this.distance = 0;
        this.furthestX = null;
    }

    update(oldX, newX) {

        // save the starting position
        if (this.furthestX === null) {

            this.furthestX = oldX;
        }

        // only new progress gets counted
        if (newX > this.furthestX) {
            this.distance += newX - this.furthestX;
            this.furthestX = newX;
        }

        // points for every 20 pixels like previously
        while (this.distance >= 20) {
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
