const container = document.getElementById("container");
const button = document.getElementById("btn");

function createGrid(size) {
  container.innerHTML = "";

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const div = document.createElement("div");
    div.classList.add("square");

    div.style.width = `${squareSize}px`;
    div.style.height = `${squareSize}px`;

    div.addEventListener("mouseover", () => {
      div.style.backgroundColor = "black";
    });

    container.appendChild(div);
  }
}

createGrid(16);

button.addEventListener("click", () => {
  let size = prompt("Enter number (max 100)");
  size = parseInt(size);

  if (size > 0 && size <= 100) {
    createGrid(size);
  }
});