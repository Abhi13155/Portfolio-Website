// ✍️ Typing Effect for Name + Tagline
const typingElement = document.getElementById("typing");
if (typingElement) {
  const text = "Abhishek S — Software Engineer";
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      typingElement.innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, 80);
    }
  }
  typeWriter();
}

// 🌐 Smooth Page Transitions
document.body.classList.add("fade-in");
window.onbeforeunload = () => {
  document.body.classList.add("fade-out");
};
