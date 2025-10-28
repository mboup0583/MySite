let users = [];  // Tableau pour stocker les utilisateurs

// Regex pour valider l'email
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

// Regex pour valider le mot de passe
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[A-Z]).{8,}$/; // Au moins 8 caractères, une majuscule, et un chiffre

// Fonction pour valider l'email
function validateEmail(email) {
  return emailRegex.test(email);
}

// Fonction pour valider le mot de passe
function validatePassword(password) {
  return passwordRegex.test(password);
}

// Formulaire d'inscription
document.getElementById('signup-form').addEventListener('submit', function(event) {
  event.preventDefault();

  // Récupérer les valeurs du formulaire
  let username = document.getElementById('username').value;
  let email = document.getElementById('signup-email').value;
  let password = document.getElementById('signup-password').value;

  // Validation de l'email
  if (!validateEmail(email)) {
    alert("L'email n'est pas valide. Veuillez entrer un email correct.");
    return;
  }

  // Validation du mot de passe
  if (!validatePassword(password)) {
    alert("Le mot de passe doit contenir au moins 8 caractères, une majuscule et un chiffre.");
    return;
  }

  // Ajouter l'utilisateur si les validations passent
  users.push({ username, email, password });
  alert("Inscription réussie!");
  document.getElementById('signup-form').reset();
});

// Formulaire de connexion
document.getElementById('login-form').addEventListener('submit', function(event) {
  event.preventDefault();

  let email = document.getElementById('login-email').value;
  let password = document.getElementById('login-password').value;

  // Validation de l'email
  if (!validateEmail(email)) {
    alert("L'email n'est pas valide. Veuillez entrer un email correct.");
    return;
  }

  // Vérification des utilisateurs enregistrés
  let user = users.find(u => u.email === email && u.password === password);

  if (user) {
    alert("Connexion réussie!");
  } else {
    alert("Email ou mot de passe incorrect.");
  }
});


// Formulaire d'inscription
/*
document.getElementById('signup-form').addEventListener('submit', function(event) {
  event.preventDefault();
  
  let username = document.getElementById('username').value;
  let email = document.getElementById('signup-email').value;
  let password = document.getElementById('signup-password').value;
  
  users.push({ username, email, password });
  alert("Inscription réussie!");
  document.getElementById('signup-form').reset();
});

// Formulaire de connexion
document.getElementById('login-form').addEventListener('submit', function(event) {
  event.preventDefault();
  
  let email = document.getElementById('login-email').value;
  let password = document.getElementById('login-password').value;
  
  let user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    alert("Connexion réussie!");
  } else {
    alert("Email ou mot de passe incorrect.");
  }
});
*/