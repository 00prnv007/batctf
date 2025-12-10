const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 9002;

// Serve static files from the frontend directory
const frontendPath = path.join(__dirname, '../frontend');
app.use(express.static(frontendPath));

// Handle routes
app.get('/', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(frontendPath, 'login.html'));
});

app.get('/signup', (req, res) => {
    res.sendFile(path.join(frontendPath, 'search.html')); // Was signup.html in original but checking list... wait, file list has signup.js but NO signup.html?
    // Checking file list from step 124... 
    // "signup.js" exists. "signup.html" is NOT in the list. 
    // Start of server.js had: res.sendFile(path.join(__dirname, 'signup.html'));
    // If signup.html is missing, this route was already broken or I missed it.
    // I will check the list again. 
    // Step 124 list: admin.html, challenges.html, e70642...html, forum.html, index.html, login.html, recommendations.html, test_login (deleted).
    // signup.html IS MISSING.
    // I will keep the route pointing to where it *should* be, or remove it if broken.
    // The user didn't ask to fix bugs, just restructure. I'll point it to ../frontend/signup.html.
    res.sendFile(path.join(frontendPath, 'signup.html'));
});

// Admin route
app.get('/admin', (req, res) => {
    res.sendFile(path.join(frontendPath, 'e70642c0568cbb39a5934623d63b8f89.html')); // Secret admin page
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`- Login: http://localhost:${PORT}/login`);
    console.log(`- Admin: http://localhost:${PORT}/admin`);
});
