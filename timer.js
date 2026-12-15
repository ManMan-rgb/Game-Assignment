export default class Timer {

    //set the starting and final time
    constructor() {
        this.startTime = 0;
        this.finalTime = "0:00";
    }

    //save the time when the game starts
    start() {
        this.startTime = millis();
    }

    //calculate elapsed time
    getTime() {

        //convert milliseconds to seconds
        let seconds = floor((millis() - this.startTime) / 1000);

        //convert seconds to minutes
        let minutes = floor(seconds / 60);

        //format the time as minutes and seconds
        return minutes + ":" + nf(seconds % 60, 2);
    }

    //stop the timer and save the final time
    stop() {
        this.finalTime = this.getTime();
    }

    //draw the timer on the screen
    draw(gameFont) {

        //get the current elapsed time
        let time = this.getTime();

        //text settings
        textFont(gameFont);
        textSize(26);
        textAlign(RIGHT, TOP);

        //dark outline and white text
        stroke('#172b45');
        strokeWeight(7);
        fill('white');

        text(time, 780, 21);
        noStroke();

        //limit the drawing area to the bottom half
        drawingContext.save();
        drawingContext.beginPath();
        drawingContext.rect(680, 33, 120, 40);
        drawingContext.clip();

        //yellow bottom half
        fill('#ffeb00');
        text(time, 780, 21);

        //restore the drawing area
        drawingContext.restore();

        //draw the stopwatch
        stroke('#172b45');
        strokeWeight(3);
        fill('#ffcc00');
        rect(646, 12, 12, 8, 2);
        circle(652, 32, 32);

        //clock face
        fill('white');
        circle(652, 32, 23);

        //clock hands
        line(652, 32, 652, 24);
        line(652, 32, 658, 32);

        noStroke();
    }
}