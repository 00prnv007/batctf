document.addEventListener('DOMContentLoaded', () => {
  const authContainer = document.getElementById('auth-container');
  const nav = document.querySelector('nav');

  // CTF Mode Check
  const ctfUser = localStorage.getItem('ctf_user');
  if (ctfUser === 'batman') {
    authContainer.innerHTML = `<button id="logout-button" class="btn btn-outline mr-2">Back to Login</button>`;
    document.getElementById('logout-button').addEventListener('click', () => {
      localStorage.removeItem('ctf_user');
      window.location.href = '/login.html';
    });

    const adminLink = document.createElement('a');
    adminLink.href = '/admin.html'; // This now redirects to secret page via server
    adminLink.className = 'text-sm font-medium text-muted-foreground transition-colors hover:text-foreground';
    adminLink.textContent = 'Admin Panel';
    nav.appendChild(adminLink);

  } else {
    // Fallback or empty
    authContainer.innerHTML = `<a href="login.html" class="btn">Login</a>`;
  }
});
