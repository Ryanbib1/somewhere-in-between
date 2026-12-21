// Records 10 and 11b. I chose the sunset comparison. Codex drafted the
// controls. Records 14, 18 and 19 cover playback, error handling and keeping
// the buttons, caption and full-size link in sync with the selected photo.

const picker = document.getElementById("time-picker");
const buttons = document.querySelectorAll(".times button");
const photoLink = document.getElementById("river-photo");
const photo = document.getElementById("river-image");
const caption = document.getElementById("river-caption");
const video = document.getElementById("river-video");
const playButton = document.getElementById("play-river");
const playIcon = document.getElementById("play-icon");
const playText = document.getElementById("play-text");

// Each still lasts three seconds in the silent video.
const views = [
  {
    file: "river-1801",
    label: "6:01 PM · Light on the water",
    alt: "A thin streak of sunlight crosses the water beside a pier."
  },
  {
    file: "river-1805",
    label: "6:05 PM · Between the buildings",
    alt: "The sun flares between two buildings and turns the ripples gold."
  },
  {
    file: "river-1809",
    label: "6:09 PM · Gold along the clouds",
    alt: "The skyline is dark now, with a golden edge on the clouds above it."
  }
];

let lastPhoto = 0;

function markTime(index) {
  buttons.forEach(function (button, position) {
    button.setAttribute("aria-pressed", position === index);
  });
  caption.textContent = views[index].label;
}

function showPhoto(index) {
  lastPhoto = index;
  video.hidden = true;
  video.pause();
  const view = views[index];
  const path = "images/" + view.file;
  photoLink.href = path + "@2x.jpg";
  photo.srcset = path + "@2x.jpg 2x";
  photo.src = path + ".jpg";
  photo.alt = view.alt;
  photoLink.hidden = false;
  playIcon.textContent = "▶";
  playText.textContent = "Play all three · 9 sec";
  markTime(index);
}

function frameIndex() {
  if (video.currentTime < 3) return 0;
  if (video.currentTime < 6) return 1;
  return 2;
}

function followVideo() {
  if (video.hidden) return;
  const index = frameIndex();
  // Announce a change only when a new photograph appears.
  if (buttons[index].getAttribute("aria-pressed") !== "true") {
    markTime(index);
  }
}

function videoUnavailable() {
  if (video.hidden) return;
  showPhoto(lastPhoto);
  caption.textContent += " · Video unavailable";
}

function toggleVideo() {
  if (!video.hidden) {
    showPhoto(frameIndex());
    return;
  }

  photoLink.hidden = true;
  video.hidden = false;
  video.currentTime = 0;
  playIcon.textContent = "↩";
  playText.textContent = "View this photo";
  markTime(0);
  video.play().catch(function (error) {
    // A quick click on a time can interrupt playback before it starts.
    if (error.name !== "AbortError") videoUnavailable();
  });
}

buttons.forEach(function (button, index) {
  button.addEventListener("click", function () {
    showPhoto(index);
  });
});
playButton.addEventListener("click", toggleVideo);
video.addEventListener("timeupdate", followVideo);
video.addEventListener("seeked", followVideo);
video.addEventListener("error", videoUnavailable);

// The original markup keeps the native player available without JavaScript.
showPhoto(0);
picker.hidden = false;
