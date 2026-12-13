
var plane = document.querySelector('#interactive-plane');

var isRotating = false;

function toggleRotation() {
  isRotating = !isRotating;
}

plane.addEventListener('click', function () {
  toggleRotation();
});

function update() {
  if (isRotating) {
    var currentRotation = plane.getAttribute('rotation');
    plane.setAttribute('rotation', {
      x: currentRotation.x,
      y: currentRotation.y + 1,
      z: currentRotation.z
    });
  }
  requestAnimationFrame(update);
}

update();
    
