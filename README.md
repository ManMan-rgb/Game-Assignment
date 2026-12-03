# Side-Scrolling Platformer

A 2D platformer game inspired by Doodle Jump, developed
using JavaScript and p5.js.

## About the Project

This game is part of the Foundations of Programming
course at Jönköping University.

The goal is to survive by jumping between platforms
while the environment scrolls horizontally.

## Controls

- A / Left Arrow: Move left
- D / Right Arrow: Move right
- Automatic jumping

## Score System

- Earn 15 points for every 20 pixels moved to the right.
- Moving left does not increase the score.
- The score is displayed in the top-left corner.

## Development Progress

- [x] Game canvas
- [x] Background and clouds
- [x] Grass textures
- [x] Character class
- [x] Character movement (A/D and arrow keys)
- [x] Gravity and automatic jumping
- [x] Collision with the grass
- [x] Canvas boundaries
- [x] Screen class
- [x] Button class
- [x] Start screen
- [x] Custom font and title
- [x] Functional PLAY button
- [x] Transition from start screen to gameplay
- [x] Score system
- [ ] Platform collision
- [ ] Platform generation
- [ ] Moving platforms
- [ ] Breaking platforms
- [ ] Horizontal scrolling
- [ ] Game over screen
- [ ] Restart functionality

## Technologies

- JavaScript
- p5.js
- Object-Oriented Programming
- Git and GitHub

## Git Workflow

- `main`: Stable version of the game.
- Individual branches: Development and testing.

## Status

Currently in development. Character movement, gravity,
grass collision, automatic jumping and canvas boundaries
are implemented.

The start screen is functional, including a custom font,
an image-based PLAY button and a transition to gameplay.

The scoring system is now implemented and displays the
player's score during gameplay.