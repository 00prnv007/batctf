document.addEventListener('DOMContentLoaded', () => {
  // Dynamic copyright year
  const yearSpan = document.getElementById('copyright-year');
  if(yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }
});
