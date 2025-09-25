function showApplyPopup() {
  if (confirm("Open to only 2nd and 3rd years. Do you wish to proceed?")) {
    window.open('https://forms.gle/n4g6HS8ncxMfbmNf8', '_blank');
  }
}

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}


const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.addEventListener("DOMContentLoaded", () => {
  // Handle all sections
  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(section);
  });

  // Handle hero buttons with the same initial styles
    const heroButtons = document.querySelectorAll(".hero-join-btn, .cta-button");
    heroButtons.forEach((button, index) => {
    button.style.opacity = "0";
    button.style.transform = "translateY(30px)";
    button.style.transition = `opacity 0.8s ease ${index * 0.4}s, transform 0.8s ease ${index * 0.4}s`;
    observer.observe(button);
  });
});

window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 100) {
    nav.style.background = "rgba(10, 10, 10, 0.98)";
    nav.style.boxShadow = "0 2px 30px rgba(0, 255, 255, 0.2)";
  } else {
    nav.style.background = "rgba(10, 10, 10, 0.95)";
    nav.style.boxShadow = "0 2px 20px rgba(0, 255, 255, 0.1)";
  }
});

function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  setTimeout(type, 1000);
}

window.addEventListener("load", () => {
  setTimeout(() => {
    const taglineElement = document.querySelector(".hero .tagline");
    if (taglineElement) {
      typeWriter(taglineElement, "- CONNECTING THE BEYOND -", 80);
    }
  }, 4000);
});

function createParticles() {
  const hero = document.querySelector(".hero");
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.style.position = "absolute";
    particle.style.width = "2px";
    particle.style.height = "2px";
    particle.style.background = "#00ffff";
    particle.style.borderRadius = "50%";
    particle.style.opacity = Math.random();
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`;
    particle.style.pointerEvents = "none";

    hero.appendChild(particle);
  }
}

const style = document.createElement("style");
style.textContent = `
            @keyframes twinkle {
                0%, 100% { opacity: 0; transform: scale(1); }
                50% { opacity: 1; transform: scale(1.5); }
            }
        `;
document.head.appendChild(style);

document.addEventListener("DOMContentLoaded", createParticles);

document.addEventListener("DOMContentLoaded", () => {
  const benefitCards = document.querySelectorAll(".benefit-card");

  benefitCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-15px) scale(1.02)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(-10px) scale(1)";
    });
  });
});

function addRippleEffect(button) {
  button.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.style.position = "absolute";
    ripple.style.borderRadius = "50%";
    ripple.style.background = "rgba(255, 255, 255, 0.3)";
    ripple.style.transform = "scale(0)";
    ripple.style.animation = "ripple 0.6s linear";
    ripple.style.pointerEvents = "none";

    button.style.position = "relative";
    button.style.overflow = "hidden";
    button.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("button");
  buttons.forEach(addRippleEffect);
});

const rippleStyle = document.createElement("style");
rippleStyle.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
document.head.appendChild(rippleStyle);
