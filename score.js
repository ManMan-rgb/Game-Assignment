export default class Score {

    //set the starting score and distance
    constructor() {
        this.score = 0;
        this.distance = 0;
        this.furthestX = 100;
    }

    //reset the score and progress
    reset() {
        this.score = 0;
        this.distance = 0;
        this.furthestX = 100;
    }

    //update the score based on character position
    update(newX) {

        //only count new forward progress
        if (newX > this.furthestX) {

            //add the new distance
            this.distance += newX - this.furthestX;

            //save the furthest position reached
            this.furthestX = newX;
        }

        //add 15 points for every 20 pixels
        while (this.distance >= 20) {
            this.score += 15;
            this.distance -= 20;
        }
    }

    //draw the score
    draw(gameFont) {

        //text settings
        textFont(gameFont);
        textSize(26);
        textAlign(LEFT, TOP);

        //dark outline
        stroke('#101b35');
        strokeWeight(7);

        //white text
        fill('white');
        text("SCORE:" + this.score, 28, 21);

        //limit the drawing area to the bottom half
        drawingContext.save();
        drawingContext.beginPath();
        drawingContext.rect(0, 33, width, 40);
        drawingContext.clip();

        //yellow bottom half
        noStroke();
        fill('#ffeb00');
        text("SCORE:" + this.score, 28, 21);

        //restore the original drawing area
        drawingContext.restore();
    }
}