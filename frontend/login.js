document.addEventListener('DOMContentLoaded', () => {
    console.log("Login script loaded");
    alert("System Check: Login Script Active v5"); // User feedback to confirm update

    // Helper to safely show toast if available
    const safeShowToast = (msg, type) => {
        // Always alert for CTF clarity if type is error or strict success
        // This ensures the user definitely sees it
        if (typeof showToast === 'function') {
            showToast(msg, type);
        } else {
            console.warn("Toast not available:", msg);
            alert(msg);
        }
    };

    // Tab Logic
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    function switchTab(tabId) {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        const activeButton = document.querySelector(`.tab - button[data - tab="${tabId}"]`);
        if (activeButton) activeButton.classList.add('active');

        tabContents.forEach(content => {
            if (content.id === tabId) {
                content.classList.add('active');
                content.style.display = 'block';
            } else {
                content.classList.remove('active');
                content.style.display = 'none';
            }
        });
    }

    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tab = button.getAttribute('data-tab');
                switchTab(tab);
            });
        });
        switchTab('operative');
    }

    // Operative Login Logic (Hardcoded CTF)
    const loginButton = document.getElementById('ctf-login-btn');
    if (loginButton) {
        console.log("Login button found via ID");
        loginButton.addEventListener('click', (e) => {
            e.preventDefault();
            console.log("Login button clicked");

            // Explicit debugging for user
            // alert('Button Clicked!'); 

            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            const originalText = loginButton.textContent;
            loginButton.disabled = true;
            loginButton.textContent = 'Verifying...';

            // Simulate network delay
            setTimeout(() => {
                if (email === 'batman@goutam' && password === 'batman1234') {
                    console.log("Credentials match");
                    safeShowToast('Access Granted. Welcome, Batman.', 'success');
                    alert('Access Granted! Redirecting...'); // Force user acknowledgement
                    localStorage.setItem('ctf_user', 'batman');

                    // Force redirect
                    window.location.replace('/admin.html');
                } else {
                    console.log("Credentials mismatch: " + email + " / " + password);
                    safeShowToast('Access Denied. Invalid credentials.', 'error');
                    alert('Access Denied. Check credentials: ' + email);
                    loginButton.disabled = false;
                    loginButton.textContent = originalText;
                }
            }, 500);
        });
    } else {
        console.error("Login button NOT found with ID ctf-login-btn");
        alert("Critical Error: Login button not found. Please refresh.");
    }

    // Dynamic copyright year
    const yearSpan = document.getElementById('copyright-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear().toString();
    }
});
