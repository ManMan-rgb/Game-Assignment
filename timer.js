export default class Timer {

    constructor() {
        this.startTime = 0;
    }

    start() {
        this.startTime = millis();
    }

    draw(gameFont) {
        let seconds = floor((millis() - this.startTime) / 1000);
        let minutes = floor(seconds / 60);

        textFont(gameFont);
        textSize(26);
        textAlign(RIGHT, TOP);

        stroke('#172b45');
        strokeWeight(7);
        fill('white');

        text(minutes + ":" + nf(seconds % 60, 2), 780, 21);

        noStroke();

        //yellow bottom half
        drawingContext.save();
        drawingContext.beginPath();
        drawingContext.rect(680, 33, 120, 40);
        drawingContext.clip();

        fill('#ffeb00');
        text(minutes + ":" + nf(seconds % 60, 2), 780, 21);

        drawingContext.restore();

        //stopwatch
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