'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const faceImage = document.getElementById('face-image');
  const backgroundMask = document.querySelector('.codo_bg-mask');
  const content = document.querySelector('.codo_content');
  const subtitle = document.querySelector('.codo_subtitle');
  const button = document.querySelector('.codo_button');
  const words = document.querySelectorAll('.codo_word');
  const introSummary = document.querySelector('.codo_intro-summary');
  const introToggle = document.querySelector('.codo_intro-cta');

  if (faceImage) {
    requestAnimationFrame(() => {
      faceImage.classList.remove('hidden');
      faceImage.classList.add('visible');
    });
  }

  if (backgroundMask) {
    backgroundMask.classList.add('show');
  }

  const revealTargets = [content, subtitle, button].filter(Boolean);
  revealTargets.forEach((element, index) => {
    setTimeout(() => {
      element.classList.add('reveal');
    }, 200 + index * 200);
  });

  words.forEach((word, index) => {
    setTimeout(() => {
      word.classList.add('animate-underline');
    }, 800 + index * 200);
  });

  if (introSummary && introToggle) {
    const toggleLabel = introToggle.querySelector('.codo_intro-cta-label');

    introToggle.addEventListener('click', () => {
      const isExpanded = introSummary.getAttribute('data-expanded') === 'true';
      introSummary.setAttribute('data-expanded', String(!isExpanded));
      introToggle.setAttribute('aria-expanded', String(!isExpanded));
      if (toggleLabel) {
        toggleLabel.textContent = !isExpanded ? 'Collapse' : 'Expand To Read More';
      }
    });
  }
});

