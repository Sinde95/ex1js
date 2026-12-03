const formulaire = document.getElementById("formulaire");
const message = document.getElementById("message");

const regexEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const regexAge = /^(1[0-1][0-9]|120|[1-9][0-9]?)$/; // 1 à 120

formulaire.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = document.getElementById("age").value.trim();

  if (nom === "") return afficher("Le nom est obligatoire.", "red");
  if (!regexEmail.test(email)) return afficher("Email invalide.", "red");
  if (!regexAge.test(age)) return afficher("Âge invalide.", "red");

  try {
    const rep = await fetch("/api/utilisateurs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom, email, age: Number(age) })
    });

    const res = await rep.json();
    afficher(res.message, rep.ok ? "green" : "red");
    if (rep.ok) formulaire.reset();
  } catch {
    afficher("Impossible de contacter le serveur.", "red");
  }
});

function afficher(texte, couleur) {
  message.textContent = texte;
  message.style.color = couleur;
}