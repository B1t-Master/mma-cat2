const video = document.getElementById("wildlifeVideo");
const btn = document.getElementById("videoBtn");

function toggleVideo() {
  if (video.paused) {
    video.play();
    btn.textContent = "Pause Video";
  } else {
    video.pause();
    btn.textContent = "Play Video";
  }
}

video.addEventListener("play", () => {
  btn.textContent = "Pause Video";
});

video.addEventListener("pause", () => {
  btn.textContent = "Play Video";
});
