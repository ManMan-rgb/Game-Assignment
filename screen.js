export default class Screen {

    //draw the start screen
    startScreen(gameFont, cube) {

        //text settings
        textFont(gameFont);
        textAlign(CENTER, CENTER);

        //title shadow and outline
        textSize(48);
        stroke('#172b45');
        strokeWeight(8);
        fill('#172b45');
        text('PLATFORMER', 400, 115);

        //white title
        fill('white');
        text('PLATFORMER', 400, 110);

        //limit the drawing area to the bottom half
        drawingContext.save();
        drawingContext.beginPath();
        drawingContext.rect(0, 110, 800, 40);
        drawingContext.clip();

        //yellow bottom half
        fill('#ffcc00');
        text('PLATFORMER', 400, 110);
        drawingContext.restore();

        //draw the subtitle ribbon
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

        //subtitle text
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

        //draw the character
        image(cube, 100, 140, 45, 45);

        //green platform
        fill('#cf8e51');
        rect(50, 250, 130, 20);
        fill('#79c34f');
        rect(50, 250, 130, 8);

        //blue platform
        fill('#2864a5');
        rect(580, 190, 45, 20);
        fill('#4da6ff');
        rect(580, 190, 45, 8);

        //red platforms
        fill('#a83232');
        rect(690, 185, 90, 20);
        rect(690, 280, 50, 20);
        fill('#ff0000');
        rect(690, 185, 90, 8);
        rect(690, 280, 50, 8);

        //yellow decorations around the play button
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

        //keyboard key boxes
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

    //draw the game over screen
    gameOverScreen(gameFont, cube, plant, rock, spikes, finalScore, finalTime) {

        //text settings
        textFont(gameFont);
        textAlign(CENTER, CENTER);

        //title shadow and outline
        textSize(48);
        stroke('#172b45');
        strokeWeight(8);
        fill('#172b45');
        text('GAME OVER', 400, 95);

        //white title
        fill('white');
        text('GAME OVER', 400, 90);

        //limit the drawing area to the bottom half
        drawingContext.save();
        drawingContext.beginPath();
        drawingContext.rect(0, 90, 800, 40);
        drawingContext.clip();

        //red bottom half
        fill('#ff4444');
        text('GAME OVER', 400, 90);
        drawingContext.restore();

        //draw the subtitle ribbon
        stroke('#172b45');
        strokeWeight(3);
        fill('white');

        beginShape();
        vertex(235, 130);
        vertex(565, 130);
        vertex(555, 145);
        vertex(565, 160);
        vertex(235, 160);
        vertex(245, 145);
        endShape(CLOSE);

        //subtitle text
        noStroke();
        fill('#172b45');
        textSize(14);
        text('YOU HIT A SPIKE!', 400, 145);

        //score and time boxes
        stroke('#172b45');
        strokeWeight(4);
        fill('#d4f1fa');
        rect(220, 180, 170, 85, 10);
        rect(410, 180, 170, 85, 10);

        //score and time labels
        noStroke();
        fill('#172b45');
        textSize(16);
        text('SCORE', 305, 200);
        text('TIME', 495, 200);

        //display the final score and time
        textSize(30);
        stroke('#172b45');
        strokeWeight(6);
        fill('#ffeb00');
        text(finalScore, 305, 238);
        text(finalTime, 495, 238);

        //decorative platform outlines
        stroke('#101b35');
        strokeWeight(3);

        //green platform
        fill('#cf8e51');
        rect(45, 275, 115, 20, 3);
        noStroke();
        fill('#79c34f');
        rect(47, 277, 111, 8);

        //blue platform
        stroke('#101b35');
        fill('#2864a5');
        rect(615, 195, 40, 20, 3);
        noStroke();
        fill('#4da6ff');
        rect(617, 197, 36, 8);

        //red platforms
        stroke('#101b35');
        fill('#a83232');
        rect(705, 180, 85, 20, 3);
        rect(705, 285, 45, 20, 3);

        noStroke();
        fill('#ff0000');
        rect(707, 182, 81, 8);
        rect(707, 287, 41, 8);
        noStroke();

        //save the drawing coordinates
        push();

        //position and rotate the character
        translate(155, 380);
        rotate(radians(10));
        image(cube, -25, -25, 50, 50);

        //restore the drawing coordinates
        pop();

        //white impact lines
        noStroke();
        fill('white');

        quad(105, 350, 110, 343, 126, 356, 123, 361);
        quad(115, 332, 122, 327, 134, 345, 129, 350);
        quad(130, 324, 137, 321, 145, 339, 139, 343);

        //left ground decorations
        image(plant, 20, 350, 60, 60);
        image(rock, 60, 370, 45, 40);

        //left spikes
        image(spikes, 180, 360, 50, 50);

        //middle ground decorations
        image(plant, 350, 365, 45, 45);
        image(plant, 390, 350, 60, 60);
        image(rock, 425, 370, 45, 40);

        //right spikes
        image(spikes, 560, 360, 50, 50);

        //right ground decorations
        image(rock, 690, 370, 45, 40);
        image(plant, 735, 350, 60, 60);
    }
}