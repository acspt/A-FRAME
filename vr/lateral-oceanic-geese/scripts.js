
if (location.hostname !== 'localhost' && window.location.protocol === 'http:') window.location.protocol = 'https:';
  

let movementType = 'teleport';
function toggleThumbstick(detail) {
  const rayPointers = ['[data-right="ray"]', '[data-left="ray"]'].map(s => document.querySelector(s));
  const type = detail.value;
  movementType = type;
  if (type === 'move') {
    cameraRig.setAttribute('movement-controls', 'enabled', true);
    for (const p of rayPointers) p.removeAttribute('mixin');
  }
  if (type === 'teleport') {
    cameraRig.setAttribute('movement-controls', 'enabled', false);
    for (const p of rayPointers) p.setAttribute('mixin', 'blink');
  }
}
const sceneEl = document.querySelector("a-scene");
sceneEl.addEventListener("enter-vr", function() {
  if (movementType === 'teleport') {
    cameraRig.setAttribute('movement-controls', 'enabled', false);
  }
});
sceneEl.addEventListener("exit-vr", function() {
  cameraRig.setAttribute('movement-controls', 'enabled', true);
});
      
