document.addEventListener('DOMContentLoaded', () => {
  const recommendationsForm = document.getElementById('recommendations-form');
  const submitButton = document.getElementById('submit-button');
  const recommendationsOutput = document.getElementById('recommendations-output');
  const toolsRecommendation = document.getElementById('tools-recommendation');
  const learningPathsRecommendation = document.getElementById('learning-paths-recommendation');

  if (recommendationsForm) {
    recommendationsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(recommendationsForm);
      const skillLevel = formData.get('skillLevel');
      const interests = formData.get('interests');

      submitButton.disabled = true;
      submitButton.textContent = 'Analyzing...';
      recommendationsOutput.classList.add('hidden');

      try {
        const response = await fetch('http://localhost:3400/flows/recommendationsFlow', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ skillLevel, interests }),
        });

        if (!response.ok) {
          throw new Error('AI is busy fighting crime. Please try again later.');
        }

        const result = await response.json();
        
        if (result.recommendations) {
          toolsRecommendation.textContent = result.recommendations.tools;
          learningPathsRecommendation.textContent = result.recommendations.learningPaths;
          recommendationsOutput.classList.remove('hidden');
        }

      } catch (error) {
        showToast(error.message, 'error');
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Get Recommendations';
      }
    });
  }


  // Dynamic copyright year
  const yearSpan = document.getElementById('copyright-year');
  if(yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }
});
