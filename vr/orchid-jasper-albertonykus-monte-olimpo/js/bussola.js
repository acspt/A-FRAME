document.addEventListener("DOMContentLoaded", function () {
  const clickable = document.querySelector("#bussola");
  const appear = document.querySelector("#colheita");
  const positions = ["#pos1", "#pos2", "#pos3"];

  clickable.classList.add("disabled");

  function pointArrowAt(targetPosition) {
    const arrowPosition = new THREE.Vector3();
    clickable.object3D.getWorldPosition(arrowPosition);

    const targetVector = new THREE.Vector3(
      targetPosition.x,
      targetPosition.y,
      targetPosition.z
    );

    const direction = new THREE.Vector3()
      .subVectors(targetVector, arrowPosition)
      .normalize();

    const arrowRotation = clickable.object3D.rotation;
    arrowRotation.y = Math.atan2(direction.x, direction.z);
    clickable.object3D.rotation.set(
      arrowRotation.x,
      arrowRotation.y,
      arrowRotation.z
    );
  }

  clickable.addEventListener("click", function handleClick() {
    if (!clickable.classList.contains("disabled")) {
      const randomPosition =
        positions[Math.floor(Math.random() * positions.length)];
      const position = document
        .querySelector(randomPosition)
        .getAttribute("position");

      appear.setAttribute("position", position);
      appear.setAttribute("visible", true);

      clickable.setAttribute("animation", {
        property: "rotation",
        to: "0 720 0",
        loop: true,
        easings: "easeOutQuad",
        dur: 2000,
      });

      setTimeout(() => {
        pointArrowAt(position);
        clickable.removeAttribute("animation");
        clickable.removeEventListener("click", handleClick);
      }, 2000);
    }
  });
});