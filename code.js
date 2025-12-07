AOS.init({ once: true, offset: 120 });

document.addEventListener("DOMContentLoaded", function () {
    const skills = [
        "Graphic Designer",
        "UI/UX Designer",
        "Front-End Developer",
    ];

    let index = 0;
    let charIndex = 0;
    const typingTarget = document.getElementById("typing-target");

    function typeSkill() {
        if (charIndex < skills[index].length) {
            typingTarget.textContent += skills[index].charAt(charIndex);
            charIndex++;
            setTimeout(typeSkill, 80);
        } else {
            setTimeout(eraseSkill, 1500);
        }
    }

    function eraseSkill() {
        if (charIndex > 0) {
            typingTarget.textContent = skills[index].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(eraseSkill, 50);
        } else {
            index = (index + 1) % skills.length;
            setTimeout(typeSkill, 200);
        }
    }

    typeSkill();
});

document.addEventListener("DOMContentLoaded", () => {
  const bars = document.querySelectorAll(".progress-bar span");
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const percent = bar.parentElement.getAttribute("data-percent");
        bar.style.width = percent + "%";
        obs.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
});

document.querySelector('.contact-form').addEventListener('submit', function(e){
  e.preventDefault();
  alert("Message sent successfully!");
  this.reset();
});

document.querySelector('.newsletter-form').addEventListener('submit', function(e){
  e.preventDefault();
  alert("Subscribed successfully!");
  this.reset();
});



  const btn = document.getElementById("themeToggle");
  const body = document.body;

  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    btn.innerHTML = '<i class="bi bi-sun"></i>';
  }

  btn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
      btn.innerHTML = '<i class="bi bi-sun"></i>';
      localStorage.setItem("theme", "dark");
    } else {
      btn.innerHTML = '<i class="bi bi-moon"></i>';
      localStorage.setItem("theme", "light");
    }
  });


document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault(); 
  const formMessage = document.getElementById('formMessage');

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const gender = document.getElementById('gender').value;
  const message = document.getElementById('message').value.trim();

  if(!firstName || !lastName || !email || !gender || !message) {
    formMessage.textContent = 'Please fill in all required fields!';
    formMessage.className = 'form-message show error';
    setTimeout(()=>formMessage.classList.remove('show'), 3000);
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(email)) {
    formMessage.textContent = 'Please enter a valid email address!';
    formMessage.className = 'form-message show error';
    setTimeout(()=>formMessage.classList.remove('show'), 3000);
    return;
  }

  formMessage.textContent = 'Your message has been sent successfully! ✅';
  formMessage.className = 'form-message show success';
  setTimeout(()=>formMessage.classList.remove('show'), 4000);

  this.reset(); 
});

