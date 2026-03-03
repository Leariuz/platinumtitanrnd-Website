function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

function contactClick() {
  window.location.href = "mailto:your@email.com";
}