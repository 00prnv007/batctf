document.addEventListener('DOMContentLoaded', () => {
  // Your web app's Firebase configuration
  const firebaseConfig = {
    "projectId": "studio-4283105853-60f25",
    "appId": "1:1015882263184:web:04975b4cc6da710a4ac615",
    "apiKey": "AIzaSyAiP7mW90f_Z2Yt5gynwPe7O3dzZUYs_sw",
    "authDomain": "studio-4283105853-60f25.firebaseapp.com",
    "measurementId": "",
    "messagingSenderId": "1015882263184"
  };

  // Initialize Firebase
  const { initializeApp } = firebase.app;
  const { getAuth, createUserWithEmailAndPassword } = firebase.auth;
  const { getFirestore, doc, setDoc, serverTimestamp } = firebase.firestore;

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const firestore = getFirestore(app);

  // Signup form submission
  const signupForm = document.getElementById('signup-form');
  if(signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = signupForm.username.value;
      const email = signupForm.email.value;
      const password = signupForm.password.value;
      const submitButton = signupForm.querySelector('button[type="submit"]');

      if (password.length < 6) {
        showToast('Password must be at least 6 characters long.', 'error');
        return;
      }

      submitButton.disabled = true;
      submitButton.textContent = 'Signing up...';

      createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          // Signed in 
          const user = userCredential.user;
          const userDocRef = doc(firestore, 'users', user.uid);
          
          return setDoc(userDocRef, {
            id: user.uid,
            username: username,
            email: user.email,
            createdAt: serverTimestamp(),
          });
        })
        .then(() => {
          showToast('Account Created! Welcome to the Academy!', 'success');
          window.location.href = '/index.html';
        })
        .catch((error) => {
          showToast(`Sign Up Failed: ${error.message}`, 'error');
          submitButton.disabled = false;
          submitButton.textContent = 'Sign Up';
        });
    });
  }

  // Dynamic copyright year
  const yearSpan = document.getElementById('copyright-year');
  if(yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }
});
