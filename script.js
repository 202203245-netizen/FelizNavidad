
const family = [
  {
    name: "Nicolás Aima Cruz",
    role: "Papá",
    message: "Gracias por tu esfuerzo, tus enseñanzas y por ser una parte tan importante de nuestra familia. Que esta Navidad te regale mucha salud, alegría y amor."
  },
  {
    name: "Rosa Lupa Alegría",
    role: "Mamá",
    message: "Gracias por tu cariño infinito, tus cuidados y por mantener unida a nuestra familia. Eres una luz que nunca deja de brillar. ¡Feliz Navidad, mamá!"
  },
  {
    name: "Hilda",
    role: "Hermana",
    message: "Que nunca te falten motivos para sonreír, sueños por cumplir y personas que te quieran. ¡Te deseamos una Navidad maravillosa!"
  },
  {
    name: "Wilber",
    role: "Hermano",
    message: "Que esta Navidad venga llena de nuevas oportunidades, salud y momentos inolvidables. ¡Un abrazo enorme!"
  },
  {
    name: "Freddy",
    role: "Hermano",
    message: "Que la alegría, la paz y el amor acompañen siempre tu camino. Gracias por formar parte de esta hermosa familia."
  },
  {
    name: "Rodrigo",
    role: "Hermano",
    message: "Que cada nuevo día te acerque a tus sueños. Te deseamos mucha felicidad y bendiciones en esta Navidad."
  },
  {
    name: "Rodrigo",
    role: "Hijo de Freddy",
    message: "Que tu vida esté llena de aventuras bonitas, sonrisas y sueños grandes. ¡Que tengas una Navidad mágica!"
  },
  {
    name: "Eduardo",
    role: "Hijo de Hilda",
    message: "Que la magia de la Navidad ilumine tu camino y que nunca pierdas esa alegría tan especial. ¡Felices fiestas!"
  }
];

const grid = document.getElementById("familyGrid");
const modal = document.getElementById("messageModal");

family.forEach((person, index) => {
  const card = document.createElement("button");
  card.className = "person-card";
  card.innerHTML = `
    <span class="ornament">${index % 2 === 0 ? "🔴" : "🟡"}</span>
    <strong>${person.name}</strong>
    <small>${person.role}</small>
  `;

  card.addEventListener("click", () => {
    document.getElementById("personName").textContent = person.name;
    document.getElementById("personMessage").textContent = person.message;
    modal.classList.add("show");
  });

  grid.appendChild(card);
});

document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.classList.remove("show");
});

// Música: el navegador necesita que el usuario pulse el botón.
const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicButton.textContent = "Ⅱ Pausar música";
    } catch (error) {
      alert("No se pudo reproducir. Comprueba que navidad.mp3 esté junto a index.html.");
    }
  } else {
    music.pause();
    musicButton.textContent = "♫ Reproducir música";
  }
});

// Centrar el árbol.
const tree = document.getElementById("tree");

document.getElementById("resetButton").addEventListener("click", () => {
  tree.cameraOrbit = "35deg 70deg 3.5m";
  tree.cameraTarget = "auto auto auto";
  tree.autoRotate = true;
});

// Detectar errores reales de carga.
const treeError = document.getElementById("treeError");

tree.addEventListener("error", () => {
  treeError.style.display = "block";
});

tree.addEventListener("load", () => {
  treeError.style.display = "none";
});

// Nieve animada.
const snow = document.getElementById("snow");

function createSnowflake() {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = Math.random() > .5 ? "❄" : "·";

  flake.style.left = Math.random() * 100 + "vw";
  flake.style.fontSize = (Math.random() * 10 + 7) + "px";
  flake.style.opacity = Math.random() * .7 + .2;
  flake.style.animationDuration = (Math.random() * 7 + 6) + "s";

  snow.appendChild(flake);

  setTimeout(() => flake.remove(), 14000);
}

setInterval(createSnowflake, 180);
