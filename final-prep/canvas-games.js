// set up canvas and charecter objects
const canvas = document.querySelector("#gameCanvas");

const character = {
  x: 10,
  y: 450,
  width: 50,
  height: 50,
  color: "blue",
  image: new Image(),
  velocityY: 0,
    velocityX:0

}

let context = canvas.getContext("2d");

// load image
character.image.src = "wisp.jpeg";
character.image.onload = function() {
  context.drawImage(character.image, character.x, character.y, character.width, character.height);
}


// game loop
requestAnimationFrame(update);

function update() {
    requestAnimationFrame(update);
    // clear the canvas
    // context.clearRect(0, 0, canvas.width, canvas.height);

    // draw the character
    // flip it sideways
    // context.scale(-1, 1);
    // context.drawImage(character.image, character.width, character.y, 50, -50);
    // // reset the transformation
    // context.setTransform(1, 0, 0, 1, 0, 0);
    
    // change character position
    character.y += character.velocityY
    character.x += character.velocityX
    if (character.x > canvas.width - character.width) {
        character.x = canvas.width - character.width;
        character.velocityX *= -0.8; // reverse direction and reduce speed
    }
    else if (character.x < 0) {
        character.x = 0;
        character.velocityX *= -0.8; // reverse direction and reduce speed
    }

    if (character.y > canvas.height - character.height) {
        character.y = canvas.height - character.height;
        character.velocityY *= -0.8; // reverse direction and reduce speed
    }
    else if (character.y < 0) {
        character.y = 0;
        character.velocityY *= -0.8; // reverse direction and reduce speed
    }
    
    // redraw the character

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(character.image, character.x, character.y, character.width, character.height);

    // whatever else
        character.velocityY *= 0.999; // apply friction to slow down the character
        character.velocityX *= 0.999; // apply friction to slow down the character

}

window.addEventListener("keydown", function (event) {
    if (event.key === "ArrowUp") {
        character.velocityY += -1;
        character.velocityY *= 1.5;
    }
    if (event.key === "ArrowDown") {
        character.velocityY += 1;
        character.velocityY *= 1.5;
    }
    if (event.key === "ArrowLeft") {
        character.velocityX += -1;
        character.velocityX *= 1.5;
    }
    if (event.key === "ArrowRight") {
        character.velocityX += 1;
        character.velocityX *= 1.5;
    }
    if (event.key === " ") {
        character.velocityY *= 2;
        character.velocityX *= 2;
    }
});
