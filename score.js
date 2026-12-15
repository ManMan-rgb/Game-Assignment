export default class Score {

    constructor() {
        this.score = 0;
        this.distance = 0;
        this.furthestX = 100;
    }

    //reset the score
    reset() {
        this.score = 0;
        this.distance = 0;
        this.furthestX = 100;
    }
    
    update(newX) {

        //only new progress gets counted
        if (newX > this.furthestX) {
            this.distance += newX - this.furthestX;
            this.furthestX = newX;
        }

        //15 points for every 20 pixels
        while (this.distance >= 20) {
            this.score += 15;
            this.distance -= 20;
        }

    }

    draw(gameFont) {
        textFont(gameFont);
        textSize(26);
        textAlign(LEFT, TOP);

        //dark outline
        stroke('#101b35');
        strokeWeight(7);

        //white text
        fill('white');
        text("SCORE:" + this.score, 28, 21);

        // yellow bottom half
        drawingContext.save();
        drawingContext.beginPath();
        drawingContext.rect(0, 33, width, 40);
        drawingContext.clip();

        noStroke();
        fill('#ffeb00');
        text("SCORE:" + this.score, 28, 21);
        
        drawingContext.restore();   
    }
}
