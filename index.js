const buttons = [...document.querySelectorAll(".drum")];
const buttonsByKey = new Map(
  buttons.map((button) => [button.dataset.key, button]),
);

// Connects each drum button to a click handler that plays its matching sound.
buttons.forEach((button) => {
  // Plays the sound associated with this specific drum button.
  button.addEventListener("click", (event) => {
    const audio = new Audio(`sounds/${button.dataset.sound}.mp3`);
    audio.play().catch((error) => {
      console.error(`Unable to play ${button.dataset.sound} sound:`, error);
    });
    buttonAnimation(button);

    // Remove mouse/touch focus so the white highlight does not remain.
    // Keep keyboard focus intact for visible, accessible keyboard navigation.
    if (event.detail > 0) button.blur();
  });
});

// Converts keyboard presses into clicks on the matching drum button.
document.addEventListener("keydown", (event) => {
  if (event.repeat) return;

  const matchingButton = buttonsByKey.get(event.key.toLowerCase());
  matchingButton?.click();
});
// this function adds animation (.pressed class) to the buttons when they are pressed.
function buttonAnimation(button) {
  if (!button) return;
  button.classList.add("pressed");
  setTimeout(function () {
    button.classList.remove("pressed");
  }, 100);
}
