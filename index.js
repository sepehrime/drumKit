const buttons = [...document.querySelectorAll(".drum")];
const buttonsByKey = new Map(
  buttons.map((button) => [button.dataset.key, button]),
);

// Connects each drum button to a click handler that plays its matching sound.
buttons.forEach((button) => {
  // Plays the sound associated with this specific drum button.
  button.addEventListener("click", () => {
    const audio = new Audio(`sounds/${button.dataset.sound}.mp3`);
    audio.play().catch((error) => {
      console.error(`Unable to play ${button.dataset.sound} sound:`, error);
    });
  });
});

// Converts keyboard presses into clicks on the matching drum button.
document.addEventListener("keydown", (event) => {
  if (event.repeat) return;

  buttonsByKey.get(event.key.toLowerCase())?.click();
});
