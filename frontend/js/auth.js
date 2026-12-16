(() => {
  const USERS_KEY = 'accUsers';
  const SESSION_KEY = 'accCurrentUser';

  const readList = (key) => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  };

  const readCurrentUser = () => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    } catch {
      return null;
    }
  };

  const setMessage = (element, text, kind = 'error') => {
    if (!element) return;
    element.textContent = text;
    element.dataset.kind = kind;
    element.hidden = false;
  };

  const digest = async (password, salt) => {
    if (!window.crypto?.subtle || !window.TextEncoder) throw new Error('secure-storage-unavailable');
    const bytes = new TextEncoder().encode(`${salt}:${password}`);
    const hash = await window.crypto.subtle.digest('SHA-256', bytes);
    return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  };

  const createSalt = () => {
    const bytes = window.crypto.getRandomValues(new Uint8Array(16));
    return [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  };

  const loginForm = document.querySelector('[data-auth-form="login"]');
  if (loginForm) {
    const message = loginForm.querySelector('[data-auth-message]');
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      message.hidden = true;
      if (!loginForm.reportValidity()) return;
      const email = String(loginForm.elements.email.value).trim().toLowerCase();
      const password = loginForm.elements.password.value;
      const user = readList(USERS_KEY).find((item) => item.email === email);
      if (!user) {
        setMessage(message, 'We couldn’t find an account with that email. Create an account first.');
        return;
      }

      try {
        const passwordHash = await digest(password, user.salt);
        if (passwordHash !== user.passwordHash) {
          setMessage(message, 'That email and password do not match. Try again.');
          return;
        }
        localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email }));
        window.location.href = 'bookings.html';
      } catch {
        setMessage(message, 'Your account could not be checked in this browser. Try again.');
      }
    });
  }

  const registerForm = document.querySelector('[data-auth-form="register"]');
  if (registerForm) {
    const message = registerForm.querySelector('[data-auth-message]');
    const passwordField = registerForm.elements.password;
    const confirmField = registerForm.elements.confirmPassword;

    registerForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      message.hidden = true;
      passwordField.setCustomValidity('');
      confirmField.setCustomValidity('');
      if (!registerForm.reportValidity()) return;

      const name = String(registerForm.elements.name.value).trim();
      const email = String(registerForm.elements.email.value).trim().toLowerCase();
      const password = passwordField.value;
      if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
        passwordField.setCustomValidity('Use at least one letter and one number.');
        passwordField.reportValidity();
        return;
      }
      if (password !== confirmField.value) {
        confirmField.setCustomValidity('Passwords do not match.');
        confirmField.reportValidity();
        return;
      }

      const users = readList(USERS_KEY);
      if (users.some((user) => user.email === email)) {
        setMessage(message, 'An account with this email already exists. Log in instead.');
        return;
      }

      try {
        const salt = createSalt();
        const passwordHash = await digest(password, salt);
        users.push({ name, email, salt, passwordHash, createdAt: new Date().toISOString() });
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        localStorage.setItem(SESSION_KEY, JSON.stringify({ name, email }));
        setMessage(message, 'Your account is ready. Opening My Bookings…', 'success');
        window.setTimeout(() => { window.location.href = 'bookings.html'; }, 700);
      } catch {
        setMessage(message, 'Your account could not be saved in this browser.');
      }
    });
  }

  const bookingsPage = document.querySelector('[data-bookings-page]');
  if (bookingsPage) {
    const guestPanel = bookingsPage.querySelector('[data-bookings-guest]');
    const list = bookingsPage.querySelector('[data-booking-list]');
    const loadingPanel = bookingsPage.querySelector('[data-bookings-loading]');
    const emptyPanel = bookingsPage.querySelector('[data-bookings-empty]');
    const errorPanel = bookingsPage.querySelector('[data-bookings-error]');
    const welcome = bookingsPage.querySelector('[data-bookings-welcome]');
    const logoutButton = bookingsPage.querySelector('[data-logout]');
    let currentUser = readCurrentUser();
    let loading = false;

    const formatBookingDate = (value) => {
      const date = new Date(value);
      return Number.isNaN(date.getTime())
        ? '—'
        : new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(date);
    };

    const renderBookings = async () => {
      list.replaceChildren();
      currentUser = readCurrentUser();
      if (!currentUser?.email) {
        guestPanel.hidden = false;
        emptyPanel.hidden = true;
        if (loadingPanel) loadingPanel.hidden = true;
        if (errorPanel) errorPanel.hidden = true;
        if (logoutButton) logoutButton.hidden = true;
        return;
      }
      guestPanel.hidden = true;
      if (logoutButton) logoutButton.hidden = false;
      if (welcome) welcome.textContent = `Signed in as ${currentUser.name || currentUser.email}.`;

      if (loading) return;
      loading = true;
      if (loadingPanel) loadingPanel.hidden = false;
      emptyPanel.hidden = true;
      if (errorPanel) errorPanel.hidden = true;

      try {
        if (!window.ACCApi) throw new Error('The booking service is unavailable. Refresh the page and try again.');
        const records = await window.ACCApi.getReservations({ email: currentUser.email });
        if (!Array.isArray(records)) throw new Error('The server returned an invalid booking list.');
        loading = false;
        if (loadingPanel) loadingPanel.hidden = true;
        emptyPanel.hidden = records.length > 0;

        records.forEach((booking) => {
        const card = document.createElement('article');
        card.className = 'booking-card';
        const top = document.createElement('div');
        top.className = 'booking-card__top';
        const heading = document.createElement('h2');
        heading.textContent = 'Table request';
        const status = document.createElement('span');
        status.className = 'booking-card__status';
        status.dataset.status = booking.status === 'cancelled' ? 'cancelled' : 'requested';
        status.textContent = booking.status === 'cancelled' ? 'cancelled' : booking.status === 'confirmed' ? 'confirmed' : 'request saved';
        top.append(heading, status);

        const details = document.createElement('dl');
        details.className = 'booking-card__details';
        const values = [
          ['Date', booking.date ? formatBookingDate(booking.date) : '—'],
          ['Time', booking.time || '—'],
          ['Guests', String(booking.guests || '—')],
          ['Name', booking.name || '—']
        ];
        values.forEach(([label, value]) => {
          const item = document.createElement('div');
          const term = document.createElement('dt');
          term.textContent = label;
          const description = document.createElement('dd');
          description.textContent = value;
          item.append(term, description);
          details.append(item);
        });
        card.append(top, details);

        if (booking.note) {
          const note = document.createElement('p');
          note.className = 'booking-card__note';
          note.textContent = booking.note;
          card.append(note);
        }

        if (booking.status !== 'cancelled') {
          const cancel = document.createElement('button');
          cancel.className = 'booking-cancel';
          cancel.type = 'button';
          cancel.textContent = 'Cancel request';
          cancel.addEventListener('click', () => {
            if (!window.confirm('Cancel this table request?')) return;
            cancel.disabled = true;
            cancel.textContent = 'Cancelling…';
            window.ACCApi.cancelReservation(booking._id)
              .then(() => renderBookings())
              .catch((error) => {
                if (errorPanel) {
                  errorPanel.textContent = error.message || 'The reservation could not be cancelled. Try again.';
                  errorPanel.hidden = false;
                }
                cancel.disabled = false;
                cancel.textContent = 'Cancel request';
              });
          });
          card.append(cancel);
        }
        list.append(card);
        });
      } catch (error) {
        loading = false;
        if (loadingPanel) loadingPanel.hidden = true;
        if (errorPanel) {
          errorPanel.textContent = error.message || 'Your bookings could not be loaded. Try again.';
          errorPanel.hidden = false;
        }
      }
    };

    document.querySelector('[data-logout]')?.addEventListener('click', () => {
      localStorage.removeItem(SESSION_KEY);
      renderBookings();
    });
    renderBookings();
  }

  document.querySelectorAll('[data-current-year]').forEach((year) => { year.textContent = new Date().getFullYear(); });
})();
