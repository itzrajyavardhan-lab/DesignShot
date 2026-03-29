// =============================================
//   DRIBBBLE CLONE — script.js
// =============================================

// ---- Filter Tab Active State ----
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ---- Hero Search: Clear on Enter ----
document.querySelector('.hero-search input').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const q = e.target.value.trim();
    if (q) {
      // Add your search logic here
      console.log('Searching for:', q);
      e.target.value = '';
    }
  }
});

// ---- Load More Button ----
document.querySelector('.load-more-btn').addEventListener('click', function () {
  this.textContent = 'Loading...';
  this.disabled = true;

  setTimeout(() => {
    this.textContent = 'Load More Shots';
    this.disabled = false;
    // Add dynamic card loading logic here
  }, 1200);
});

// ---- Heart / Like Toggle on Cards ----
document.querySelectorAll('.overlay-btn.heart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isLiked = btn.classList.toggle('liked');
    btn.textContent = isLiked ? '❤' : '♥';
    btn.style.color = isLiked ? '#ea4c89' : '';
  });
});

const toggleBtn = document.getElementById("theme-toggle");

// Saved theme load karo
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "🌃";
}

// Click event
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "🌃";
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "🌅";
  }
});