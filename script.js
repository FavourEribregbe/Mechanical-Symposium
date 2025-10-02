// Smooth scroll for navigation
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    document.getElementById(targetId).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Countdown to symposium
const countdown = document.createElement("div");
countdown.style.textAlign = "center";
countdown.style.margin = "20px";
document.querySelector("header .banner").appendChild(countdown);

function updateCountdown() {
  const eventDate = new Date("2025-10-11");
  const now = new Date();
  const diff = eventDate - now;

  if (diff > 0) {
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    countdown.innerHTML = <h3>${days} days to go!</h3>;
  } else {
    countdown.innerHTML = "<h3>The Symposium is Live!</h3>";
  }
}
setInterval(updateCountdown, 1000);
updateCountdown();