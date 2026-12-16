(() => {
  const form = document.querySelector('[data-reservation-form]');
  if (!form) return;

  const dateField = form.querySelector('[data-booking-date]');
  const result = document.querySelector('[data-reservation-success]');
  const summary = document.querySelector('[data-reservation-summary]');
  const message = document.querySelector('[data-reservation-error]');
  const submitButton = form.querySelector('[type="submit"]');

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

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (dateField) {
      dateField.setCustomValidity(dateField.value && dateField.value < today() ? 'Choose today or a future date.' : '');
    }
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const reservation = {
      name: String(data.get('name')).trim(),
      phone: String(data.get('phone')).trim(),
      email: String(data.get('email')).trim().toLowerCase(),
      date: String(data.get('date')),
      time: String(data.get('time')),
      guests: Number(data.get('guests')),
      note: String(data.get('note') || '').trim()
    };

    if (message) message.hidden = true;
    if (submitButton) submitButton.disabled = true;

    try {
      if (!window.ACCApi) throw new Error('The reservation service is unavailable. Please try again later.');
      const saved = await window.ACCApi.createReservation(reservation);
      if (!saved || !saved._id) throw new Error('The server did not confirm the reservation. Please try again.');

      const date = new Date(`${reservation.date}T00:00:00`);
      const dateText = new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(date);
      summary.textContent = `${dateText} at ${reservation.time} · ${reservation.guests} ${reservation.guests === 1 ? 'guest' : 'guests'}. Your table request was saved for ${reservation.email}.`;
      form.reset();
      form.hidden = true;
      if (message) message.hidden = true;
      result.hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (error) {
      if (message) {
        message.textContent = error.message || 'Your table request could not be saved. Please try again.';
        message.hidden = false;
      }
      if (submitButton) submitButton.disabled = false;
    }
  });

  dateField?.addEventListener('input', () => dateField.setCustomValidity(''));
  document.querySelector('[data-new-reservation]')?.addEventListener('click', () => {
    form.reset();
    if (dateField) dateField.min = today();
    result.hidden = true;
    form.hidden = false;
    if (submitButton) submitButton.disabled = false;
    form.querySelector('[name="name"]')?.focus();
  });

  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
