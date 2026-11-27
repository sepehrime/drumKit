const drums = ["tom1", "tom2", "tom3", "tom4", "snare", "crash", "kick"];
const buttons = document.querySelectorAll("button");

buttons.forEach((item, index) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    console.log(item.innerHTML);
    const audio = new Audio(`./sounds/${drums[index]}.mp3`);
    audio.play();
  });
});

document.addEventListener("keydown", (event) => {
  const button = [...buttons].find(
    (item) => item.innerHTML.trim().toLowerCase() === event.key.toLowerCase(),
  );
  button?.click();
});
