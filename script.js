
const clickBtn = document.getElementById("clickBtn");
const clickMessage = document.getElementById("clickMessage");

clickBtn.addEventListener("click", () => {
  alert("button clicked!")
});

// Light/Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

resetBtn.addEventListener("click", () => {
  count = 0;
  countDisplay.textContent = count;
});


const faqQuestion = document.querySelector(".faq-question");
const faqAnswer = document.querySelector(".faq-answer");

faqQuestion.addEventListener("click", () => {
  faqAnswer.classList.toggle("hidden");
})
const form = document.getElementById("signupForm");
const formMessages = document.getElementById("formMessages");

form.addEventListener("submit", (e) => {
  e.preventDefault(); 

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  let errors = [];

  
  if (name.length < 2) {
    errors.push("Name must be at least 2 characters long.");
  }


  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    errors.push("Enter a valid email address.");
  }

  
  if (password.length < 6) {
    errors.push("Password must be at least 6 characters long.");
  }

  
  if (errors.length > 0) {
    formMessages.style.color = "red";
    formMessages.textContent = errors.join(" ");
  } else {
    formMessages.style.color = "green";
    formMessages.textContent = "✅ Form submitted successfully!";
    form.reset();
  }
});
