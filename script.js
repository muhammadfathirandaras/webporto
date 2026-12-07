/* ===== Script portofolio ===== */
document.addEventListener('DOMContentLoaded', () => {

  // 1. Tahun otomatis di footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // 2. Garis tipis di navbar saat halaman di-scroll
  const navbar = document.getElementById('mainNav');
  const toggleNavbarLine = () => navbar.classList.toggle('scrolled', window.scrollY > 10);
  toggleNavbarLine();
  window.addEventListener('scroll', toggleNavbarLine, { passive: true });

  // 3. Tutup menu mobile setelah link diklik
  const navMenu = document.getElementById('navMenu');
  document.querySelectorAll('#navMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  // 4. Animasi progress bar saat section Skills terlihat
  const bars = document.querySelectorAll('.progress-bar');
  const barObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.level + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(bar => barObserver.observe(bar));

  // 5. Validasi form kontak
  // Catatan: belum ada server, jadi pesan tidak benar-benar terkirim.
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');

  form.addEventListener('submit', event => {
    event.preventDefault();
    alertBox.innerHTML = '';

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const nama = document.getElementById('nama').value.trim();
    alertBox.innerHTML =
      `<div class="alert alert-success mb-0">Terima kasih, ${nama}. Pesan kamu sudah tercatat.</div>`;
    form.reset();
    form.classList.remove('was-validated');
  });
});