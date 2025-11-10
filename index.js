canvas = document.querySelector("canvas")
ctx = canvas.getContext("2d")

default_canvas_colour = "rgb(170,215,230)"
dead_canvas_colour = "red"

current_canvas_colour = default_canvas_colour

canvas.width = 1024
canvas.height = 576

score = document.getElementById("score")
score_accurate = 0

const FLOOR_HEIGHT = 500
const GRAVITY = 0.2

const PLAYER_HEIGHT = 150
const PLAYER_WIDTH = 50

const OBSTACLE_HEIGHT = 60
const OBSTACLE_WIDTH = 30
const OBSTACLE_OFFSET = 400
const SPACER = canvas.width/3


//  main canvas with a border - the square the game runs in inside the browser 
ctx.fillStyle = current_canvas_colour
ctx.rect(0, 0, canvas.width, canvas.height)
ctx.fillRect(0, 0, canvas.width, canvas.height)
ctx.lineWidth = 10
ctx.stroke()

//  floor
ctx.strokeStyle = "black"
ctx.lineWidth = 2
ctx.moveTo(0, FLOOR_HEIGHT)
ctx.lineTo(canvas.width, FLOOR_HEIGHT)
ctx.stroke()

//  class for both player and obstacles
class Sprite {
  constructor ({position, velocity, colour, height, width, canJump, dead}) {
    this.position = position
    this.velocity = velocity
    this.colour = colour
    this.height = height
    this.width = width
    this.canJump = true 
    this.dead = false 
  }

  draw() {
    ctx.fillStyle = this.colour
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height)
  }

  update() {
    player.draw()
    obstacle1.draw()
    obstacle2.draw()
    obstacle3.draw()

    //  change the sprites position based on its velocity
    this.position.y += this.velocity.y
    this.position.x += this.velocity.x

    //  allow the player to jump only once before they touch the ground again
    if(player.position.y + player.height + player.velocity.y >= FLOOR_HEIGHT) {
      player.velocity.y = 0
      player.canJump = true
    }
    else {
      player.velocity.y += GRAVITY
    }

    //  cycles the obstacles
    if (obstacle1.position.x < -OBSTACLE_WIDTH) {
      obstacle1.position.x = canvas.width + (Math.random() * OBSTACLE_OFFSET);
    }

    if (obstacle2.position.x < -OBSTACLE_WIDTH) {
      obstacle2.position.x = canvas.width + (Math.random() * OBSTACLE_OFFSET);
    }

    if (obstacle3.position.x < -OBSTACLE_WIDTH) {
      obstacle3.position.x = canvas.width + (Math.random() * OBSTACLE_OFFSET);
    }

    //  collision detection
    if((player.position.y+PLAYER_HEIGHT > FLOOR_HEIGHT-OBSTACLE_HEIGHT) &&
    ((player.position.x > obstacle1.position.x && player.position.x < obstacle1.position.x+OBSTACLE_WIDTH)||
    (player.position.x > obstacle2.position.x && player.position.x < obstacle2.position.x+OBSTACLE_WIDTH)||
    (player.position.x > obstacle3.position.x && player.position.x < obstacle3.position.x+OBSTACLE_WIDTH))) {

      //  sets death screen
      current_canvas_colour = dead_canvas_colour
      player.dead = true
      document.getElementById("death_screen").style.display = "block"
      document.getElementById("restart_instructions").style.display = "block"
      document.getElementById("score").style.marginTop = "900px"
      document.getElementById("score").style.fontSize = "30px"
    }

    //  increase the score if the player isn't dead
    if (player.dead == false) {
      score_accurate = score_accurate + 0.01
      score.innerHTML = parseInt(score_accurate)
    }
  }
}

//  create objects
const player = new Sprite ({
  position: {x: 100, y: 200},
  velocity: {x: 0, y: 0},
  colour: "black",
  height: PLAYER_HEIGHT,
  width: PLAYER_WIDTH
})

const obstacle1 = new Sprite ({
  position: {x: canvas.width + (Math.random() * OBSTACLE_OFFSET), y: FLOOR_HEIGHT-OBSTACLE_HEIGHT},
  velocity: {x: -5, y: 0},
  colour: "black",
  height: OBSTACLE_HEIGHT,
  width: OBSTACLE_WIDTH
})

const obstacle2 = new Sprite ({
  position: {x: canvas.width + (Math.random() * OBSTACLE_OFFSET) + 1*SPACER, y: FLOOR_HEIGHT-OBSTACLE_HEIGHT},
  velocity: {x: -5, y: 0},
  colour: "black",
  height: OBSTACLE_HEIGHT,
  width: OBSTACLE_WIDTH
})

const obstacle3 = new Sprite ({
  position: {x: canvas.width + (Math.random() * OBSTACLE_OFFSET) + 2*SPACER, y: FLOOR_HEIGHT-OBSTACLE_HEIGHT},
  velocity: {x: -5, y: 0},
  colour: "black",
  height: OBSTACLE_HEIGHT,
  width: OBSTACLE_WIDTH
})

//  loops and redraws the game for each frame
function animation() {
  window.requestAnimationFrame(animation)

  //  update main canvas
  ctx.beginPath()
  ctx.fillStyle = current_canvas_colour
  ctx.strokeStyle = "black"
  ctx.rect(0, 0, canvas.width, canvas.height)
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.lineWidth = 10
  ctx.stroke()

  //  update floor
  ctx.beginPath()
  ctx.strokeStyle = "black"
  ctx.moveTo(0, FLOOR_HEIGHT)
  ctx.lineTo(canvas.width, FLOOR_HEIGHT)
  ctx.lineWidth = 2
  ctx.stroke()

  player.update()
  obstacle1.update()
  obstacle2.update()
  obstacle3.update()
}

//  listens for keypress and jumps when space is pressed
window.addEventListener("keydown", function(event) {
  if(event.key == " " && player.canJump == true && player.dead == false) {
    player.velocity.y = -20
    player.canJump = false
  }

  //  if enter is pressed whilst the player is dead it resets everything back to defaults (restarts)
  if(event.key == "Enter" && player.dead == true) {
    player.dead = false
    obstacle1.position.x = canvas.width+(2*OBSTACLE_OFFSET)
    obstacle2.position.x = canvas.width+(4*OBSTACLE_OFFSET)
    obstacle3.position.x = canvas.width+(6*OBSTACLE_OFFSET)
    current_canvas_colour = default_canvas_colour
    document.getElementById("death_screen").style.display = "none"
    document.getElementById("restart_instructions").style.display = "none"

    score_accurate = 0
    score.innerHTML = 0

    document.getElementById("score").style.fontSize = "100px";
    document.getElementById("score").style.marginTop = "100px"
    document.getElementById("score").style.marginBottom = "400px";
    document.getElementById("score").style.fontSize = "100px";
  }
})

//  starts the animation loop (runs the game)
animation()
