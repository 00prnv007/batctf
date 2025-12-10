document.addEventListener('DOMContentLoaded', () => {
  const challenges = [
    {
      id: "2",
      title: "Find the Secret Message",
      description: "There's a hidden message somewhere on the admin panel. Your mission is to find it.",
      difficulty: "Easy",
      hint: "Look for UI elements that might not seem interactive at first glance. Sometimes secrets are hidden in plain sight.",
      link: "/admin.html"
    },
    {
      id: "3",
      title: "Beginner's Quiz",
      description: "Answer the four questions on the homepage to prove your basic knowledge.",
      difficulty: "Easy",
      hint: "Most answers can be found on the homepage itself. For the flags, think about who the master of Gotham is and the spirit of the holidays.",
      link: "/index.html"
    },
  ];

  const accordionContainer = document.getElementById('challenges-accordion');

  challenges.forEach(challenge => {
    const item = document.createElement('div');
    item.className = 'accordion-item border-b';

    const trigger = document.createElement('button');
    trigger.className = 'accordion-trigger flex justify-between items-center w-full py-4 px-2 text-lg font-headline text-left';
    trigger.innerHTML = `
      <div class="flex items-center gap-4">
        ${getDifficultyIcon(challenge.difficulty)}
        <span>${challenge.title}</span>
        <span class="badge ${getDifficultyClass(challenge.difficulty)}">${challenge.difficulty}</span>
      </div>
      <svg class="h-6 w-6 shrink-0 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    `;

    const content = document.createElement('div');
    content.className = 'accordion-content overflow-hidden transition-all duration-200 ease-in-out';
    content.style.maxHeight = '0';
    content.innerHTML = `
      <div class="p-4 space-y-4">
        <p class="text-muted-foreground">${challenge.description}</p>
        <div>
          <h4 class="font-bold mb-2">Hint:</h4>
          <p class="font-code text-sm bg-muted p-3 rounded-md">${challenge.hint}</p>
        </div>
        ${challenge.link ? `<a href="${challenge.link}" class="btn btn-primary">Go to Challenge</a>` : ''}
      </div>
    `;

    trigger.addEventListener('click', () => {
      const isOpen = content.style.maxHeight !== '0px';
      // Close all other items
      document.querySelectorAll('.accordion-content').forEach(c => c.style.maxHeight = '0px');
      document.querySelectorAll('.accordion-trigger svg').forEach(svg => svg.style.transform = 'rotate(0deg)');

      if (!isOpen) {
        content.style.maxHeight = content.scrollHeight + "px";
        trigger.querySelector('svg').style.transform = 'rotate(180deg)';
      }
    });

    item.appendChild(trigger);
    item.appendChild(content);
    accordionContainer.appendChild(item);
  });

  function getDifficultyIcon(difficulty) {
    switch (difficulty) {
      case 'Easy':
        return `<svg class="h-5 w-5 text-green-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
      case 'Medium':
        return `<svg class="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
      case 'Hard':
        return `<svg class="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    }
  }

  function getDifficultyClass(difficulty) {
    switch (difficulty) {
      case 'Easy': return 'bg-green-700';
      case 'Medium': return 'bg-yellow-700';
      case 'Hard': return 'bg-red-700';
    }
  }
  
  // Dynamic copyright year
  const yearSpan = document.getElementById('copyright-year');
  if(yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }
});
