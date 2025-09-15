document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.favorite-toggle-form').forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button');
      const url = form.action;
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Accept': 'application/json' }
        });
        const data = await res.json();
        if (data.action === 'added') {
          btn.classList.remove('btn-outline-primary');
          btn.classList.add('btn-warning');
          btn.textContent = 'Saved';
        } else if (data.action === 'removed') {
          btn.classList.remove('btn-warning');
          btn.classList.add('btn-outline-primary');
          btn.textContent = 'Save';
        }
      } catch (err) {
        console.error('Favorite toggle failed', err);
        window.location.reload();
      }
    })
  })
})
