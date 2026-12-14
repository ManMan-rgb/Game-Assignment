export default class Button {

    constructor(x, y, w, h) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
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
        textSize(30);
        textAlign(CENTER, CENTER);
        text('PLAY', this.x + 105, this.y + 35);

        //play icon
        triangle(460, 256, 460, 284, 480, 270);    
    }

    isHovered() {
        if (mouseX >= this.x && mouseX <= this.x + this.w) {
            if (mouseY >= this.y && mouseY <= this.y + this.h) {
                return true;
            }
        }
        return false;
    }
} 