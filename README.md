# Side-Scrolling Platformer

A 2D platformer game, developed using JavaScript and p5.js.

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
- [x] Platform collision
- [x] Moving platforms
- [x] Breaking platforms
- [x] Simple game character art?
- [x] Make gd-cube match the actual hitbox
- [ ] Horizontal scrolling
- [ ] Keep initial grass platform, but make it where Ground kills you (x for death spot)
- [ ] Game Over condition and Restart Screen implementations (score + time)
- [ ] Platform Generation
- [ ] Optionally some simple platform textures?

- [ ] Game-over screen
- [ ] Restart functionality (r to restart, or possibly 'esc' for pause menu)
- [ ] Horizontal Platform generation

## Technologies

- JavaScript
- p5.js
- Object-Oriented Programming
- Git and GitHub

## Git Workflow

- `main`: Stable version of the game.
- Individual branches: Development and testing.

### Status

Currently in development. Character movement, gravity,
grass collision automatic jumping and some canvas boundaries are implemented. As well as 3 different types of platforms (normal, moving, & breaking) with collision are working. 

The start screen is functional, including a custom font,
an image-based PLAY button and a transition to gameplay.
Simple ground textures were implemented.

The scoring system is now implemented and displays the
player's score during gameplay.

### Newest Changes Summarized

1. I got a pass-though one-way platform with collision from the top working (look in 'platform.js', collision in 'character.js' & implementation in 'main.js'). Maybe we could give it some simple textures later on, like we did with the grond... 

2. I fixed a GaMe bReAkInG! score glitch in score.js in which you could cover the same distance twice and double your score indefinitely. Where:
- Every 20 new pixels of progress = 15 points.
- Moving backwards = 0 points.
- Added: Returning to a previously reached position = 0 points.
- And then gaining points when passing the furthest-reached point again. 

wow, i feel like a dev already

3. Got a simple geometry dash cube .png and upscayled it (in assets: named "gd-cube" implemented in main.js and changed in character.js, should we do some cooler design ourselves?)

### Newest Changes Summarized v2

1. Made 2 new platform types within the platform class, currently color coated to show the difference (blue = moving, red = breaking). The platforms are currently stationary. 

2. Made a simple moving platform in 'platform.js'

3. Made a simple breaking platform in 'platform.js' and made a revision in 'character.js' under the "check collision with platforms"

- both platforms seem to be working

4. Added some more notes in the code 