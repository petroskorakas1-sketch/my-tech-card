function showPersonalMessage() {
  const result = document.getElementById("result");

  result.textContent = "Γεια σας! Είμαι ο Πέτρος Κόρακας και μαθαίνω Git, GitHub και JavaScript!";
}

const revealButton = document.getElementById("reveal-button");

revealButton.addEventListener("click", showPersonalMessage);Message);