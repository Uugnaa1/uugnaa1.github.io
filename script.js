const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const copyButton = document.getElementById('copyEmail');
copyButton?.addEventListener('click', async () => {
  const email = copyButton.dataset.email;
  if (!email || email.includes('YOUR_EMAIL')) {
    copyButton.textContent = 'Add your email first';
    setTimeout(() => copyButton.textContent = 'Copy email', 1800);
    return;
  }
  try {
    await navigator.clipboard.writeText(email);
    copyButton.textContent = 'Copied ✓';
    setTimeout(() => copyButton.textContent = 'Copy email', 1800);
  } catch {
    copyButton.textContent = email;
  }
});

document.querySelector('.menu-btn')?.addEventListener('click', () => {
  document.querySelector('.nav-links')?.classList.toggle('open');
});
