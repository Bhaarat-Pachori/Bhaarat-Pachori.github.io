// Dark / Light theme switch
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle?.querySelector('.theme-icon');
const themeLabel = themeToggle?.querySelector('.theme-label');

function syncThemeButton(theme) {
  if (!themeIcon || !themeLabel) return;
  if (theme === 'light') {
    themeIcon.textContent = '🌙';
    themeLabel.textContent = 'Dark';
  } else {
    themeIcon.textContent = '☀️';
    themeLabel.textContent = 'Light';
  }
}

syncThemeButton(document.documentElement.getAttribute('data-theme') || 'dark');

themeToggle?.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  syncThemeButton(next);
});

// Research topic filter
const filterButtons = document.querySelectorAll('.filter-btn');
const paperCards = document.querySelectorAll('.paper-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    paperCards.forEach((card) => {
      const tags = (card.dataset.tags || '').split(/\s+/);
      const show = filter === 'all' || tags.includes(filter);
      card.classList.toggle('is-hidden', !show);
    });
  });
});

// Expandable Abstract & BibTeX drawers
document.querySelectorAll('.drawer-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.target);
    if (!target) return;
    target.hidden = !target.hidden;
  });
});

// One-click copy BibTeX
document.querySelectorAll('.copy-bib-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const code = btn.closest('.bibtex-box')?.querySelector('code')?.textContent;
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.trim());
      const prev = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = prev), 1500);
    } catch {
      btn.textContent = 'Select & copy manually';
    }
  });
});

// Copy email button
document.querySelectorAll('.copy-email-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const email = btn.dataset.email;
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      const prev = btn.textContent;
      btn.textContent = `Copied (${email})`;
      setTimeout(() => (btn.textContent = prev), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
});
