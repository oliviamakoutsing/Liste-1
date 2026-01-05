//     const form = document.getElementById("nameForm");
//     const input = document.getElementById("studentName");
//     const list = document.getElementById("nameAdded");
//     form.addEventListener("submit", function(e) {
//     e.preventDefault();
//     const name = input.value.trim();
//     if (name !== "") {
//         if ([...list.children].some(child => child.textContent.toLowerCase() === name.toLowerCase())) return;
//         list.style.display = "block";

//         const wrap = document.createElement("div");
//         wrap.className = "student-card";
//         wrap.textContent = name;

//         list.appendChild(wrap);
//         input.value = "";
//     }
// });
// const notes = [0, 5, 10, 15, 20, 25];
// console.log(Math.max(...notes));

const form = document.getElementById("nameForm");
const input = document.getElementById("studentName");
const list = document.getElementById("nameAdded");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = input.value.trim();

  if (name === "") {
    return; // Ne rien faire si vide
  }

  // Vérifier si le nom existe déjà (insensible à la casse)
  if (
    [...list.children].some(
      (child) => child.textContent.toLowerCase() === name.toLowerCase()
    )
  ) {
    alert("Ce nom est déjà dans la liste !");
    return;
  }

  // Créer la carte étudiant
  const wrap = document.createElement("div");
  wrap.className = "student-card";
  wrap.textContent = name; // Le nom apparaît ici

  // Ajouter à la liste
  list.appendChild(wrap);

  // Vider le champ
  input.value = "";
});

// Ce code est hors de la fonction → il peut rester si tu veux tester Math.max
const notes = [0, 5, 10, 15, 20, 25];
console.log(Math.max(...notes)); // Affiche 25
