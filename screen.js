export default class Screen {

    startScreen(gameFont) {
        textFont(gameFont);
        textSize(50);
        textAlign(CENTER, CENTER);
        fill('#9d7691');
        text('PLATFORMER', 400, 150);
    }
}