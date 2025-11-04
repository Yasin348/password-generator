const passwordBox1 = document.getElementById("password1");
const passwordBox2 = document.getElementById("password2");
const generateBtn = document.getElementById("generate-btn");

// Conjunto de caracteres para las contraseñas
const characters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=<>?";

// Longitud de las contraseñas
const passwordLength = 12;

// Función para generar una contraseña aleatoria
function generatePassword() {
  let password = "";
  for (let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }
  return password;
}

// Evento: generar dos contraseñas nuevas al hacer clic
generateBtn.addEventListener("click", function () {
  passwordBox1.textContent = generatePassword();
  passwordBox2.textContent = generatePassword();
});



