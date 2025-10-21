const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // page reload nahi hoga

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if(name === '' || email === '' || message === '') {
    formMessage.style.color = 'red';
    formMessage.textContent = "Please fill all fields!";
  } else {
    formMessage.style.color = 'green';
    formMessage.textContent = "Thanks! Your message has been sent.";
    form.reset();
  }
});
