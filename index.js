const buttons = document.querySelectorAll(".drum");
const sounds = [
  "sounds/tom-1.mp3",
  "sounds/tom-2.mp3",
  "sounds/tom-3.mp3",
  "sounds/tom-4.mp3",
  "sounds/snare.mp3",
  "sounds/crash.mp3",
  "sounds/kick-bass.mp3",
];

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    const audio = new Audio(sounds[i]);
    audio.play();
  });
}
