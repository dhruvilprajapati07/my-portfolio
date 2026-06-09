function sendMessage() {

  let username = document.getElementById("name").value;
  let userEmail = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;

  document.getElementById("output").innerHTML =
    "Thanks " + username +
    "! We will contact you on " + userEmail +
    ". Phone: " + phone;

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
}

let text = ["web Developer", "Frontend Developer", "Freelancer"];
  let count = 0;
  let index = 0;
  let currentText = "";
  let letter = "";
  
  function type() {
  
  if (count === text.length) { count = 0; }
  
  currentText = text[count];
  letter = currentText.slice(0, + +index);
  
  document.getElementById("typing").textContent = letter;
  
  if (letter.length === currentText.length) { count++;
  index = 0;
  }
  
  setTimeout(type, 200);
  }
  
  type();
  
  window.onload = function() {
    
    document.querySelector(".html").style.width = "90%";
    
    document.querySelector(".css").style.width = "75%";
    
    document.querySelector(".js").style.width = "55%";
  }

const text = "frontend developer";
let i = 0;

function typeText() {
  if (i < text.length) {
    
    document.getElementById("typing").innerHTML += TextchartAt(i);
    i++;
    stTimeout(typeText, 100);
  }
}

typeText();

const hiddenElements = document.querySelectorAll('.hidden');

window.addEventListener('scroll', () => {
  hiddenElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    
    if (top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});

const sections = document.querySelectorAll("section");  
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let current = "";
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    
    if (scrollY => sectionTop) {
      current = section.getAttribute("id");
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove("active");
    
    if (link.getAtrribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});