export default class Screen {

    startScreen(gameFont, cube) {

        textFont(gameFont);
        textAlign(CENTER, CENTER);

        //title
        textSize(48);
        stroke('#172b45');
        strokeWeight(8);
        fill('#172b45');
        text('PLATFORMER', 400, 115);

        fill('white');
        text('PLATFORMER', 400, 110);

        //yellow bottom half
        drawingContext.save();
        drawingContext.beginPath();
        drawingContext.rect(0, 110, 800, 40);
        drawingContext.clip();
        fill('#ffcc00');
        text('PLATFORMER', 400, 110);
        drawingContext.restore();

        //subtitle ribbon
        strokeWeight(3);
        fill('white');
        beginShape();
        vertex(235, 150);
        vertex(565, 150);
        vertex(555, 165);
        vertex(565, 180);
        vertex(235, 180);
        vertex(245, 165);
        endShape(CLOSE);

        noStroke();
        fill('#172b45');
        textSize(14);
        text('AN INFINITE RUNNER', 400, 165);

        //character movement trails
        fill(255, 255, 255, 220);

        beginShape();
        vertex(55, 200);
        bezierVertex(65, 178, 80, 165, 92, 160);
        vertex(92, 166);
        bezierVertex(78, 172, 65, 185, 55, 200);
        endShape(CLOSE);

        beginShape();
        vertex(65, 210);
        bezierVertex(75, 190, 85, 180, 92, 177);
        vertex(92, 183);
        bezierVertex(80, 189, 72, 200, 65, 210);
        endShape(CLOSE);

        image(cube, 100, 140, 45, 45);

        //platforms
        fill('#cf8e51');
        rect(50, 250, 130, 20);
        fill('#79c34f');
        rect(50, 250, 130, 8);

        fill('#2864a5');
        rect(580, 190, 45, 20);
        fill('#4da6ff');
        rect(580, 190, 45, 8);

        fill('#a83232');
        rect(690, 185, 90, 20);
        rect(690, 280, 50, 20);
        fill('#ff0000');
        rect(690, 185, 90, 8);
        rect(690, 280, 50, 8);

        //button decorations
        fill('#ffe34d');
        quad(238, 210, 246, 205, 264, 228, 259, 232);
        quad(225, 228, 229, 220, 259, 239, 256, 243);
        quad(225, 248, 255, 250, 255, 255, 225, 258);
        quad(540, 280, 565, 270, 568, 280, 542, 285);
        quad(540, 290, 570, 294, 566, 303, 540, 295);
        quad(540, 300, 560, 316, 554, 323, 536, 305);

        //dark platform outlines
        noFill();
        stroke('#101b35');
        strokeWeight(3);

        rect(50, 250, 130, 20, 3);
        rect(580, 190, 45, 20, 3);
        rect(690, 185, 90, 20, 3);
        rect(690, 280, 50, 20, 3);

        noStroke();

        //controls boxes
        noFill();
        stroke('white');
        strokeWeight(3);
        rect(180, 330, 240, 45, 12);
        rect(435, 330, 185, 45, 12);

        //keyboard keys
        fill('white');
        stroke('#172b45');
        rect(195, 340, 25, 25, 4);
        rect(227, 340, 25, 25, 4);
        rect(259, 340, 25, 25, 4);
        rect(291, 340, 25, 25, 4);
        rect(445, 340, 25, 25, 4);

        //controls text
        noStroke();
        fill('#172b45');
        textSize(12);
        text('A', 207, 352);
        text('D', 239, 352);
        text('MOVE', 365, 352);
        text('AUTO JUMP', 545, 352);

        //arrow icons
        triangle(265, 352, 278, 345, 278, 359);
        triangle(310, 352, 297, 345, 297, 359);
        triangle(451, 357, 464, 357, 457, 347);
    }
}