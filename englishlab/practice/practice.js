'use strict';

const search = document.querySelector('#search');
const topic = document.querySelector('#topic');
const status = document.querySelector('#result-count');
const cards = [...document.querySelectorAll('.example')];
const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').trim();
const entries = cards.map(card => ({ card, text: normalize(card.textContent) }));

function filterExamples() {
  const words = normalize(search.value).split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const { card, text } of entries) {
    card.hidden = (topic.value !== '' && topic.value !== card.dataset.topic) ||
      !words.every(word => text.includes(word));
    if (!card.hidden) matches++;
  }
  status.textContent = matches === 0 ? 'No matches.' :
    matches === 1 ? '1 example set' : `${matches} example sets`;
}

document.querySelector('#filters').hidden = false;
search.addEventListener('input', filterExamples);
topic.addEventListener('change', filterExamples);
filterExamples();
