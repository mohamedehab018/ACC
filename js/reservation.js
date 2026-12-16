(() => {
  const form = document.querySelector('[data-reservation-form]');
  if (!form) return;

  const dateField = form.querySelector('[data-booking-date]');
  const result = document.querySelector('[data-reservation-success]');
  const summary = document.querySelector('[data-reservation-summary]');
  const message = document.querySelector('[data-reservation-error]');
  const key = 'accBookings';

  const today = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  };

  if (dateField) {
    dateField.min = today();
    const query = new URLSearchParams(window.location.search);
    ['date', 'time', 'guests'].forEach((name) => {
      const value = query.get(name);
      const field = form.elements.namedItem(name);
      if (value && field) field.value = value;
    });
  }

  const readBookings = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (dateField) {
      dateField.setCustomValidity(dateField.value && dateField.value < today() ? 'Choose today or a future date.' : '');
    }
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const booking = {
      id: `acc-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: String(data.get('name')).trim(),
      phone: String(data.get('phone')).trim(),
      email: String(data.get('email')).trim().toLowerCase(),
      date: String(data.get('date')),
      time: String(data.get('time')),
      guests: Number(data.get('guests')),
      note: String(data.get('note') || '').trim(),
      status: 'requested',
      createdAt: new Date().toISOString()
    };

    try {
      const bookings = readBookings();
      bookings.unshift(booking);
      localStorage.setItem(key, JSON.stringify(bookings));
    } catch {
      if (message) {
        message.textContent = 'Your table request could not be saved. Try again.';
        message.hidden = false;
      }
      return;
    }

    const date = new Date(`${booking.date}T00:00:00`);
    const dateText = new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(date);
    summary.textContent = `${dateText} at ${booking.time} · ${booking.guests} ${booking.guests === 1 ? 'guest' : 'guests'}. Your table request was saved for ${booking.email}.`;
    form.hidden = true;
    if (message) message.hidden = true;
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  dateField?.addEventListener('input', () => dateField.setCustomValidity(''));
  document.querySelector('[data-new-reservation]')?.addEventListener('click', () => {
    form.reset();
    if (dateField) dateField.min = today();
    result.hidden = true;
    form.hidden = false;
    form.querySelector('[name="name"]')?.focus();
  });

  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
