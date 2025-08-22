const quotes = [
  {
    text: "The only limit to our realization of tomorrow is our doubts of today.",
    author: "Franklin D. Roosevelt",
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  {
    text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein",
  }
];
function buildCard(q) {
  const article = document.createElement('article');
  article.className = 'quote-card';

  const img = document.createElement('img');
  img.src = q.photo;
  img.alt = q.author;
  img.onerror = () => {
    img.src = 'data:image/svg+xml;charset=UTF-8,' +
      encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260"><rect width="100%" height="100%" fill="#444"/><text x="50%" y="50%" fill="#ddd" font-size="20" font-family="Arial" text-anchor="middle" alignment-baseline="middle">Image not available</text></svg>`);
  };

  const p = document.createElement('p');
  p.className = 'text';
  p.textContent = q.text;

  const a = document.createElement('div');
  a.className = 'author';
  a.textContent = `— ${q.author}`;

  article.appendChild(img);
  article.appendChild(p);
  article.appendChild(a);

  return article;
}

function renderQuotes() {
  const container = document.getElementById('s1');
  if (!container) {
    console.error('Container with id "s1" not found.');
    return;
  }
  container.innerHTML = '';
  quotes.forEach(q => container.appendChild(buildCard(q)));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderQuotes);
} else {
  renderQuotes();
}
