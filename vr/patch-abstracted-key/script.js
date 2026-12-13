var pivot = document.querySelector("#pivot");
var isOpen = false;

function rotateDoor() {
  var newRotationY = isOpen ? 0 : 90;
  pivot.setAttribute("rotation", { x: 0, y: newRotationY, z: 0 });
  isOpen = !isOpen;
}

pivot.addEventListener("click", function () {
  rotateDoor();
});
