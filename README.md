# Side-Scrolling Platformer

A 2D platformer game, developed using JavaScript and p5.js.

## About the Project

This game is part of the Foundations of Programming
course at Jönköping University.

The goal is to survive by jumping between platforms
and avoiding spikes while the environment scrolls horizontally.

## Controls

- A / Left Arrow: Move left
- D / Right Arrow: Move right
- Automatic jumping

## Score System

- Earn 15 points for every 20 pixels moved to the right.
- Moving left does not increase the score.
- Returning to a previously reached position does not increase the score.
- The score is displayed in the top-left corner.

## Development Progress

- [x] Game canvas
- [x] Background and clouds
- [x] Grass textures
- [x] Character class
- [x] Character movement (A/D and arrow keys)
- [x] Gravity and automatic jumping
- [x] Collision with the grass
- [x] Left boundary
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
- [x] Simple game character art
- [x] Make gd-cube match the actual hitbox
- [x] Horizontal scrolling
- [x] Platform and cloud generation
- [x] Random platform heights and types
- [x] Game timer
- [x] Plants, rocks and spikes
- [x] Spike class
- [x] Spike collision
- [x] Game over condition 
- [x] Game over screen (score + time)
- [x] Functional RESTART button
- [x] Reset game functionality
- [x] Infinite spike generation
- [x] Improve platform and spike generation
- [x] Prevent overlapping platforms
- [ ] Final testing finalllyyyy (˶ˆᗜˆ˵)

## Technologies

- JavaScript
- p5.js
- Object-Oriented Programming
- Git and GitHub

## Git Workflow

- `main`: Stable version of the game.
- Individual branches: Development and testing.

### Status

Currently in development.

Character movement, gravity, automatic jumping,
grass collision and platform collision are implemented.

The start screen has been redesigned with a new pixel font,
visual controls and a custom PLAY button.

The scoring system rewards the player for new forward
progress and remains visible while the world scrolls.

The game timer displays the elapsed time since pressing PLAY.

Horizontal scrolling is implemented using a camera
that follows the character.

Platforms are generated infinitely with random heights
and three different types (normal, moving and breaking).

The clouds scroll slower than the platforms and repeat
infinitely to create a sense of depth.

Plants, rocks and spikes have been added to the ground.

Spike collision, game over and restart functionality
are implemented.

The game over screen displays the final score and time.

Spikes are generated infinitely.

Platform and spike generation have been improved.

Ground decorations now repeat infinitely.

Jump speed and platform sizes have been adjusted.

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

### Newest Changes Summarized v3

1. Added horizontal scrolling in 'main.js' using a camera that follows the character.

2. Implemented platform generation as the character moves to the right.

3. Added random platform heights.

4. Added random generation of normal, moving and breaking platforms.

5. Made the clouds scroll.

trust the process (optional) ^-^

### Newest Changes Summarized v4

1. Redesigned the start screen in 'screen.js'.

2. Added a new font and visual controls.

3. Redesigned the PLAY button in 'button.js'.

### Newest Changes Summarized v5

1. Redesigned the score display in 'score.js'.

2. Added a game timer with a stopwatch icon in 'timer.js'.

3. Improved the platform design with dark outlines.

The game looks better, but we still can't even die ?-?

### Newest Changes Summarized v6

1. Added plant, rock and spike PNGs in 'assets'.

2. Added plants, rocks and spikes to the ground in 'main.js'.

### Newest Changes Summarized v7

1. Added the game over screen in 'screen.js'.

2. Added the RESTART button in 'button.js'.

3. Created 'spike.js' and implemented spike collision.

4. Added the final score and time to the game over screen.

5. Implemented restart functionality.

6. Added infinite spike generation.

We can finally die! ^-^

### Newest Changes Summarized v8

1. Fixed overlapping moving platforms.

2. Improved platform and spike generation.

3. Added infinite ground decorations.

4. Adjusted platform sizes and jump speed.

5. Increased the game difficulty.