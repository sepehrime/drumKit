const buttons = [...document.querySelectorAll(".drum")];
const buttonsByKey = new Map(
  buttons.map((button) => [button.dataset.key, button]),
);

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const audio = new Audio(`sounds/${button.dataset.sound}.mp3`);
    audio.play().catch((error) => {
      console.error(`Unable to play ${button.dataset.sound} sound:`, error);
    });
  });
});

document.addEventListener("keydown", (event) => {
  if (event.repeat) return;

  buttonsByKey.get(event.key.toLowerCase())?.click();
});
