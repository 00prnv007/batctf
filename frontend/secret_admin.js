document.addEventListener('DOMContentLoaded', () => {
    // --- State Management (Simulated backend) ---
    // In a real app, this would come from Firestore as per the React code.
    // Here we simulate it with an in-memory list seeded with CTF data.
    let users = [
        { id: 'user1', username: 'joker', email: 'joker@arkham.city', createdAt: Date.now() },
        { id: 'user2', username: 'penguin', email: 'penguin@ice.lounge', createdAt: Date.now() },
        { id: 'user3', username: 'riddler', email: 'riddler@enigma.com', createdAt: Date.now() }
    ];

    const currentUser = { email: 'admin@gotham.net' }; // Simulate logged in admin

    // --- DOM Elements ---
    const usersTableBody = document.getElementById('users-table-body');
    const addUserForm = document.getElementById('add-user-form');
    const batFab = document.getElementById('bat-fab');
    const secretDialog = document.getElementById('secret-dialog');
    const closeDialogBtn = document.getElementById('close-dialog-btn');

    // --- Render Functions ---
    function renderUsers() {
        if (!usersTableBody) return;
        usersTableBody.innerHTML = '';

        if (users.length === 0) {
            usersTableBody.innerHTML = `
                <tr>
                    <td colspan="3" class="text-center p-4 text-muted-foreground">No operatives have registered yet.</td>
                </tr>`;
            return;
        }

        users.forEach(user => {
            // Don't show admin in list (similar to React code filter)
            if (user.email === 'admin@gotham.net') return;

            const row = document.createElement('tr');
            row.className = "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted";
            row.innerHTML = `
                <td class="p-4 align-middle font-medium">${user.username}</td>
                <td class="p-4 align-middle">${user.email}</td>
                <td class="p-4 align-middle text-right">
                    <button class="btn btn-destructive h-8 w-8 p-0 remove-user-btn" data-id="${user.id}">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        <span class="sr-only">Delete</span>
                    </button>
                </td>
            `;
            usersTableBody.appendChild(row);
        });

        // Re-attach event listeners to new buttons
        document.querySelectorAll('.remove-user-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const userId = btn.getAttribute('data-id');
                const username = users.find(u => u.id === userId)?.username;
                handleRemoveUser(userId, username);
            });
        });
    }

    // --- Event Handlers ---

    function handleAddUser(e) {
        e.preventDefault();
        const usernameInput = document.getElementById('new-username');
        const emailInput = document.getElementById('new-email');
        const passwordInput = document.getElementById('new-password');
        const submitBtn = addUserForm.querySelector('button[type="submit"]');

        const username = usernameInput.value;
        const email = emailInput.value;
        // Password would be used in real auth, ignored in simulation

        // Loading state
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<svg class="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Creating...';

        setTimeout(() => {
            const newUser = {
                id: 'user-' + Date.now(),
                username: username,
                email: email,
                createdAt: Date.now()
            };
            users.push(newUser);

            // Reset form
            usernameInput.value = '';
            emailInput.value = '';
            passwordInput.value = '';

            renderUsers();
            safeShowToast(`Successfully created user ${username}.`, 'success');

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 800); // Simulate network delay
    }

    function handleRemoveUser(userId, username) {
        if (confirm(`Are you absolutely sure?\n\nThis action will permanently delete the user data for ${username}.`)) {
            users = users.filter(u => u.id !== userId);
            renderUsers();
            safeShowToast(`Successfully removed ${username}'s data.`, 'success');
        }
    }

    // --- Toast Helper (Copy from login.js) ---
    const safeShowToast = (msg, type) => {
        if (typeof showToast === 'function') {
            showToast(msg, type);
        } else {
            alert(msg);
        }
    };

    // --- Initialization ---
    if (addUserForm) addUserForm.addEventListener('submit', handleAddUser);

    // Secret Dialog Logic
    if (batFab) {
        batFab.addEventListener('click', (e) => {
            console.log('Bat FAB clicked');
            e.preventDefault();
            // Force flex display
            secretDialog.style.display = 'flex';
            secretDialog.classList.remove('hidden');
        });
    }

    if (closeDialogBtn) {
        closeDialogBtn.addEventListener('click', () => {
            console.log('Close dialog clicked');
            secretDialog.style.display = 'none';
            secretDialog.classList.add('hidden');
        });
    }

    // Dynamic copyright year
    const yearSpan = document.getElementById('copyright-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear().toString();
    }

    // Initial Render
    renderUsers();
});
