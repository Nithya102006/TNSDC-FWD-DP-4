// Typewriter Effect

const text = "Computer Science Student | Aspiring Full-Stack Developer";

let i = 0;

function typeWriter() {

  if (i < text.length) {

    document.getElementById("tagline").innerHTML += text.charAt(i);

    i++;

    setTimeout(typeWriter, 90);

  }

}

typeWriter();

// Button action

function sayHello() {

  alert("Hey 👋 Thanks for reaching out! Let’s build something amazing together 🚀");

}