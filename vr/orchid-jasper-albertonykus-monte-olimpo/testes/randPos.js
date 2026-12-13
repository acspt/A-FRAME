document.addEventListener("DOMContentLoaded", function () {
  
  const clickableBox = document.querySelector("#clickable-box");
  const appearSphere = document.querySelector("#appear-sphere");
  const positions = ["#pos1", "#pos2", "#pos3"];

  clickableBox.addEventListener("click", function () {
    const randomPosition =
      positions[Math.floor(Math.random() * positions.length)];
    const position = document
      .querySelector(randomPosition)
      .getAttribute("position");

    appearSphere.setAttribute("position", position);
    appearSphere.setAttribute("visible", true);
  });
});
