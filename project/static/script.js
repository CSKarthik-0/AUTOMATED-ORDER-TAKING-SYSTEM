// script.js – Smart Canteen general helpers
// (most real-time logic lives in each template's inline <script>)

// Smooth hover lift for any .food-card or .role-card
document.querySelectorAll(".food-card, .role-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-6px)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});
