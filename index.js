const buttons = [...document.querySelectorAll(".drum")];
const buttonsByKey = new Map(
  buttons.map((button) => [button.dataset.key, button]),
);
const rockButton = document.querySelector("#rock-button");
const rockStatus = document.querySelector("#rock-status");
const rockPattern = [
  { beat: 0, sound: "crash" },
  { beat: 0, sound: "kick" },
  { beat: 1, sound: "snare" },
  { beat: 2, sound: "kick" },
  { beat: 3, sound: "snare" },
  { beat: 4, sound: "kick" },
  { beat: 4, sound: "tom1" },
  { beat: 4.5, sound: "tom2" },
  { beat: 5, sound: "tom3" },
  { beat: 5.5, sound: "tom4" },
  { beat: 6, sound: "kick" },
  { beat: 6.5, sound: "snare" },
  { beat: 7, sound: "kick" },
  { beat: 7, sound: "crash" },
];
const secondsPerBeat = 60 / 96;
const soundBuffers = new Map();
let audioContext;

async function loadSound(sound) {
  if (soundBuffers.has(sound)) return soundBuffers.get(sound);

  const response = await fetch(`sounds/${sound}.mp3`);
  if (!response.ok) {
    throw new Error(`Failed to load ${sound}.mp3: ${response.status}`);
  }

  const buffer = await response.arrayBuffer();
  const decodedSound = await audioContext.decodeAudioData(buffer);
  soundBuffers.set(sound, decodedSound);
  return decodedSound;
}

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

rockButton.addEventListener("click", async () => {
  rockButton.disabled = true;
  rockButton.textContent = "Getting ready...";
  rockStatus.textContent = "Loading drum sounds...";

  try {
    audioContext ??= new AudioContext();
    await audioContext.resume();
    await Promise.all(
      [...new Set(rockPattern.map(({ sound }) => sound))].map(loadSound),
    );

    const startTime = audioContext.currentTime + 0.05;
    const endTime = startTime + 5;

    rockPattern.forEach(({ beat, sound }) => {
      const source = audioContext.createBufferSource();
      source.buffer = soundBuffers.get(sound);
      source.connect(audioContext.destination);
      source.start(startTime + beat * secondsPerBeat);
      source.stop(endTime);
    });

    rockButton.textContent = "Rocking...";
    rockStatus.textContent = "Playing a five-second drum combo.";
    window.setTimeout(
      () => {
        rockButton.disabled = false;
        rockButton.textContent = "Let's Rock!";
        rockStatus.textContent = "";
      },
      Math.ceil((endTime - audioContext.currentTime) * 1000),
    );
  } catch (error) {
    console.error("Unable to play the drum combo:", error);
    rockButton.disabled = false;
    rockButton.textContent = "Let's Rock!";
    rockStatus.textContent = "Could not load the drum combo. Please try again.";
  }
});
