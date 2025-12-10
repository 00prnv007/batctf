document.addEventListener('DOMContentLoaded', () => {
  const threats = [
    {
      icon: `<svg class="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10c-2.4 0-4.5 1-6 2.5 1.5 1.5 3.6 2.5 6 2.5s4.5-1 6-2.5c-1.5-1.5-3.6-2.5-6-2.5z"/><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zM2 12h2.5"/><path d="M19.5 12H22"/><path d="m5.5 18.5 1-1"/><path d="m17.5 6.5 1-1"/><path d="m5.5 5.5 1 1"/><path d="m17.5 17.5 1 1"/></svg>`,
      title: "Malware",
      description: "Malicious software like viruses, ransomware, and spyware designed to damage or disable computer systems.",
    },
    {
      icon: `<svg class="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 5.5a2.5 2.5 0 0 0-5 0V8H9v4h6V8h-1.5z"/><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zM2 12h2.5"/><path d="M19.5 12H22"/></svg>`,
      title: "Phishing",
      description: "Fraudulent attempts, usually made through email, to steal sensitive information like passwords and credit card numbers.",
    },
    {
      icon: `<svg class="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2l20 20"/><path d="M8.5 16.5a2.5 2.5 0 0 0 5 0V14H8.5v2.5z"/><path d="M12 2a10 10 0 0 0-8.5 14.5M22 12a10 10 0 0 0-4.5-8.5"/></svg>`,
      title: "Denial-of-Service (DoS) Attacks",
      description: "Overwhelming a system's resources to make it unavailable to its intended users.",
    },
    {
      icon: `<svg class="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h2.5"/><path d="M18.5 12H21"/><path d="m6.5 17.5 1-1"/><path d="m16.5 7.5 1-1"/><path d="m6.5 6.5 1 1"/><path d="m16.5 16.5 1 1"/><path d="M12 8v8"/><path d="m9 10 3-3 3 3"/><path d="m9 14 3 3 3-3"/></svg>`,
      title: "Man-in-the-Middle (MitM)",
      description: "An attacker secretly intercepts and alters communications between two parties who believe they are directly communicating with each other.",
    },
    {
      icon: `<svg class="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>`,
      title: "SQL Injection",
      description: "A malicious SQL query is inserted into an application's input, allowing an attacker to control the application's database.",
    },
    {
      icon: `<svg class="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18-6-6 6-6"/><path d="M8 6h8v12H8z"/></svg>`,
      title: "Cross-Site Scripting (XSS)",
      description: "Injecting malicious scripts into trusted websites, which then execute on a victim's browser, stealing data or performing actions.",
    },
  ];

  const protectiveMeasures = [
    "Use strong, unique passwords for different accounts and enable two-factor authentication (2FA).",
    "Keep your software and operating systems updated to patch security vulnerabilities.",
    "Be cautious of suspicious emails, links, and attachments.",
    "Use a firewall and reputable antivirus software.",
    "Regularly back up your important data to a separate location."
  ];

  const quizQuestions = [
    {
      id: "q1",
      question: "What is the practice of protecting computer systems from digital attacks called?",
      correctAnswer: "cybersecurity"
    },
    {
      id: "q2",
      question: "What is a fraudulent attempt, usually via email, to steal sensitive information called?",
      correctAnswer: "phishing"
    },
  ];

  const threatsContainer = document.querySelector('.grid');
  threats.forEach(threat => {
    const card = document.createElement('div');
    card.className = 'text-center bg-card/50 backdrop-blur-sm card p-6 rounded-lg border';
    card.innerHTML = `
      <div class="card-header items-center flex justify-center">${threat.icon}</div>
      <div class="card-content">
        <h3 class="mt-4 font-headline card-title">${threat.title}</h3>
        <p class="text-muted-foreground">${threat.description}</p>
      </div>
    `;
    threatsContainer.appendChild(card);
  });

  const measuresContainer = document.querySelector('.card-content.space-y-4');
  protectiveMeasures.forEach(measure => {
    const measureEl = document.createElement('div');
    measureEl.className = 'flex items-start gap-4';
    measureEl.innerHTML = `
      <svg class="h-6 w-6 text-primary flex-shrink-0 mt-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
      <p class="text-muted-foreground">${measure}</p>
    `;
    measuresContainer.appendChild(measureEl);
  });

  const quizForm = document.getElementById('quiz-form');
  const quizQuestionsContainer = quizForm.querySelector('.space-y-6') || quizForm;

  quizQuestions.forEach(q => {
    const questionEl = document.createElement('div');
    questionEl.className = 'space-y-2';
    questionEl.innerHTML = `
      <div class="flex items-center gap-2">
        <label for="${q.id}">${q.question}</label>
      </div>
      <div class="relative">
        <input id="${q.id}" name="${q.id}" placeholder="Your answer..." class="input pr-10">
        <span class="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 hidden"></span>
      </div>
    `;
    // Prepend to form, before the submit button
    quizForm.insertBefore(questionEl, quizForm.lastElementChild);
  });

  quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(quizForm);
    let allCorrect = true;

    quizQuestions.forEach(q => {
      const userAnswer = (formData.get(q.id))?.toLowerCase().trim();
      const input = document.getElementById(q.id);
      const icon = input.nextElementSibling;

      if (userAnswer === q.correctAnswer.toLowerCase()) {
        input.classList.remove('border-destructive', 'bg-red-900/20');
        input.classList.add('border-green-500', 'bg-green-900/20');
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 text-green-500"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        icon.classList.remove('hidden');
      } else {
        input.classList.remove('border-green-500', 'bg-green-900/20');
        input.classList.add('border-destructive', 'bg-red-900/20');
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 text-destructive"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
        icon.classList.remove('hidden');
        allCorrect = false;
      }
    });

    if (allCorrect) {
      showToast('Correct! Well done, operative.', 'success');
    } else {
      showToast('One or more answers are wrong. Keep investigating.', 'error');
    }
  });

  // Dynamic copyright year
  const yearSpan = document.getElementById('copyright-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }
});
