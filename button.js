export default class Button {

    constructor(x, y, w, h, label = "PLAY") {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.label = label;
    }

    draw() {

        //button
        stroke('#172b45');
        strokeWeight(5);
        fill('#ffcc00');
        rect(this.x, this.y, this.w, this.h, 8);

        //button text
        noStroke();
        fill('#172b45');
        
        if (this.label === "RESTART") {
            textSize(24);
        } else {
            textSize(30);
        }
        
        textAlign(CENTER, CENTER);
        text(this.label, this.x + this.w / 2 - 20, this.y + this.h / 2);

        //play icon
        if (this.label === "PLAY") {
            triangle(
                this.x + this.w - 30, this.y + 16,
                this.x + this.w - 30, this.y + 44,
                this.x + this.w - 10, this.y + 30,
            );
        }

        //restart icon
        if (this.label === "RESTART") {

            let iconX = this.x + this.w - 28;
            let iconY = this.y + this.h / 2;

            noFill();
            stroke('#172b45');
            strokeWeight(5);

            arc(iconX, iconY, 24, 24, 0, PI + HALF_PI);

            noStroke();
            fill('#172b45');

            triangle(
                iconX - 6, iconY - 5,
                iconX + 8, iconY - 5,
                iconX + 8, iconY - 18
            );
        }
    }

    //check if mouse is hovering over the button
    isHovered() {
        return(
            mouseX >= this.x &&
            mouseX <= this.x + this.w &&
            mouseY >= this.y &&
            mouseY <= this.y + this.h
        );
    }
} 