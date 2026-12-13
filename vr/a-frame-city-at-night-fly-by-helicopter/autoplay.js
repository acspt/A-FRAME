document.addEventListener("DOMContentLoaded", function () {
  const playButton = document.getElementById("play-btn");
  const audioContext = THREE.AudioContext.getContext();

  function resumeAudioContext() {
    if (audioContext.state === "suspended") {
      audioContext.resume().then(() => {
        console.log("AudioContext resumed");
        playAllSounds();
      });
    } else {
      playAllSounds();
    }
  }

  playButton.addEventListener("click", function () {
    resumeAudioContext();
    console.log("press");
  });
});
function playAllSounds() {
  var entities = document.querySelectorAll(".autoplay");
  console.log("play all");
  entities.forEach(function (entity) {
    entity.components.sound.playSound();
  });
}
