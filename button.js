export default class Button {

    constructor(img, x, y, w, h) {
        this.img = img;
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
    }

    draw() {
        image(this.img, this.x, this.y, this.w, this.h);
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