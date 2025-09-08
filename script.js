// Typing effect

const texts = ["Web Developer", "Designer", "Coder"];

let count = 0, index = 0, currentText = '', letter = '';

(function type() {

  if (count === texts.length) count = 0;

  currentText = texts[count];

  letter = currentText.slice(0, ++index);

  document.querySelector('.typing').textContent = letter;

  if (letter.length === currentText.length) {

    count++;

    index = 0;

    setTimeout(type, 1000);

  } else {

    setTimeout(type, 100);

  }

})();

// Form validation

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  alert("Message Sent Successfully!");

});