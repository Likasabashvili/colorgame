const container = document.querySelector(".game-container");
const colorName = document.getElementById("color-name");
const scoreDisplay = document.getElementById("score");

let score = 0; 

// კუბების შექმნა
function createCubes(count) {
  container.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const cube = document.createElement("div");
    cube.classList.add("cube");
    cube.style.width = "100px";
    cube.style.height = "100px";
    cube.style.display = "inline-block";
    cube.style.margin = "5px";
    cube.style.cursor = "pointer";
    container.appendChild(cube);
  }
}

function randomDarkColor() {
  const r = Math.floor(Math.random() * 150);
  const g = Math.floor(Math.random() * 150);
  const b = Math.floor(Math.random() * 150);
  return `rgb(${r}, ${g}, ${b})`;
}

function lightenColor(rgbColor, amount) {
  const values = rgbColor.match(/\d+/g);
  const r = Math.min(255, Number(values[0]) + amount);
  const g = Math.min(255, Number(values[1]) + amount);
  const b = Math.min(255, Number(values[2]) + amount);
  return `rgb(${r}, ${g}, ${b})`;
}

// თამაშის იწყება
function startGame(count) {
  createCubes(count);

  const baseColor = randomDarkColor();
  const correctColor = lightenColor(baseColor, 50);

  const cubes = document.querySelectorAll(".cube");
  const correctIndex = Math.floor(Math.random() * cubes.length);

  colorName.textContent = `Pick this color: ${correctColor}`;

  cubes.forEach((cube, i) => {
    cube.style.backgroundColor = i === correctIndex ? correctColor : baseColor;

    cube.onclick = () => {
      if (i === correctIndex) {
        score++;
        scoreDisplay.textContent = `Score: ${score}`; 

        Swal.fire({
          title: "Correct!",
          text: `Your score is ${score}`,
          icon: "success",
        }).then(() => {
          startGame(count); 
        });
      } else {
        cube.style.backgroundColor = "#333"; // შეცდომის შემთხვევაში ფერი მუქდება
      }
    };
  });
}

startGame(4);
