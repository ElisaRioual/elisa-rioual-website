const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}
document.getElementById("year").textContent = new Date().getFullYear();

const portrait = document.querySelector(".portrait-photo");
const portraitPlaceholder = document.querySelector(".portrait-placeholder");
if (portrait && portraitPlaceholder) {
  portrait.addEventListener("load", () => {
    portrait.style.display = "block";
    portraitPlaceholder.style.display = "none";
  });
  portrait.addEventListener("error", () => {
    portrait.style.display = "none";
    portraitPlaceholder.style.display = "flex";
  });
  if (portrait.complete && portrait.naturalWidth > 0) {
    portrait.style.display = "block";
    portraitPlaceholder.style.display = "none";
  }
}
