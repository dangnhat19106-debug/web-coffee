document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll('a[href^="#"]');
  const loginTriggers = document.querySelectorAll('.login-trigger');
  const orderTriggers = document.querySelectorAll('.order-trigger');
  const modal = document.getElementById('loginModal');
  const modalClose = modal.querySelectorAll('[data-close]');
  const authForm = document.getElementById('authForm');

  links.forEach((link) => {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");
      if (targetId === "#" || targetId === "") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  loginTriggers.forEach((button) => {
    button.addEventListener('click', function () {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  orderTriggers.forEach((button) => {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  modalClose.forEach((button) => {
    button.addEventListener('click', closeModal);
  });

  modal.addEventListener('click', function (event) {
    if (event.target.hasAttribute('data-close')) {
      closeModal();
    }
  });

  authForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const loginValue = authForm.login.value.trim();
    const passwordValue = authForm.password.value;
    const registered = JSON.parse(localStorage.getItem('registeredAccount') || 'null');

    if (!loginValue || !passwordValue) return;
    if (!registered) {
      alert('Tài khoản chưa tồn tại. Vui lòng đăng ký trước.');
      window.location.href = 'register.html';
      return;
    }

    if (registered.login !== loginValue || registered.password !== passwordValue) {
      alert('Email/số điện thoại hoặc mật khẩu không đúng. Nếu bạn chưa đăng ký, vui lòng tạo tài khoản mới.');
      return;
    }

    localStorage.setItem('coffeeAccount', registered.login);
    window.location.href = 'account.html';
  });

  // no additional form switching required for login modal

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
});
