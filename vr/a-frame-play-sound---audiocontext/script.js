document.addEventListener("DOMContentLoaded", function () {
  const startscreen = document.getElementById("start-screen");
  const playButton = document.getElementById("play-btn");
  var scene = document.getElementById("myScene");
  const audioContext = THREE.AudioContext.getContext();

  function resumeAudioContext() {
    if (audioContext.state === "suspended") {
      audioContext.resume().then(() => {
        console.log("AudioContext resumed");
        document.querySelector("a-sound").components.sound.playSound();
      });
    } else {
      document.querySelector("a-sound").components.sound.playSound();
    }
  }

  playButton.addEventListener("click", function () {
    startscreen.style.display = "none";
    scene.style.display = "block";

    resumeAudioContext();
    console.log("press");
  });
});
