
(function () {
  var form = document.querySelector('[data-quick-reservation]');
  if (!form) return;

  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-quick-reserve-trigger]'));
  var closeBtn = form.querySelector('[data-quick-reserve-close]');
  var dateInput = form.querySelector('[data-reservation-date]');
  var guestInput = form.querySelector('[name="guests"]');
  var timeInput = form.querySelector('[name="time"]');

  function localDateString(date) {
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  if (dateInput) {
    dateInput.min = localDateString(new Date());
  }

  function isOpen() {
    return form.classList.contains('is-open');
  }

  function setOpen(open, moveFocus) {
    form.classList.toggle('is-open', open);
    triggers.forEach(function (t) {
      t.setAttribute('aria-expanded', String(open));
    });
    if (open && moveFocus && dateInput) {
      dateInput.focus();
    }
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      setOpen(!isOpen(), true);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      setOpen(false);
      if (triggers[0]) triggers[0].focus();
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      if (triggers[0]) triggers[0].focus();
    }
  });

  document.addEventListener('click', function (event) {
    if (!isOpen()) return;
    if (form.contains(event.target)) return;
    if (triggers.some(function (t) { return t.contains(event.target); })) return;
    setOpen(false);
  });

  if (window.location.hash === '#quick-reservation') {
    setOpen(true, false);
  }

  form.addEventListener('submit', function (event) {
    if (dateInput) {
      dateInput.setCustomValidity(
        dateInput.value && dateInput.value < localDateString(new Date())
          ? 'Choose today or a future date.'
          : ''
      );
    }

    if (guestInput) {
      guestInput.setCustomValidity(
        Number(guestInput.value) < 1 || Number(guestInput.value) > 20
          ? 'Enter between 1 and 20 guests.' : ''
      );
    }

    if (timeInput) timeInput.setCustomValidity('');

    if (!form.reportValidity()) {
      event.preventDefault();
    }
  });

  [dateInput, guestInput, timeInput].forEach(function (input) {
    if (!input) return;
    input.addEventListener('input', function () {
      input.setCustomValidity('');
    });
  });
})();
