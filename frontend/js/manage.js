(() => {
  'use strict';

  const formCard = document.getElementById('item-form-card');
  const form = document.getElementById('menu-item-form');
  const formEyebrow = document.getElementById('form-eyebrow');
  const formHeading = document.getElementById('form-heading');
  const formError = document.getElementById('form-error');
  const submitBtn = document.getElementById('submit-btn');
  const resetBtn = document.getElementById('reset-btn');
  const cancelEditBtn = document.getElementById('cancel-edit-btn');

  const idInput = document.getElementById('item-id');
  const nameInput = document.getElementById('item-name');
  const categoryInput = document.getElementById('item-category');
  const priceInput = document.getElementById('item-price');
  const imageInput = document.getElementById('item-image');
  const descriptionInput = document.getElementById('item-description');
  const availableInput = document.getElementById('item-available');
  const featuredInput = document.getElementById('item-featured');

  const previewImg = document.getElementById('image-preview');
  const previewPlaceholder = document.getElementById('image-preview-placeholder');

  const banner = document.getElementById('manage-banner');
  const tbody = document.getElementById('manage-tbody');
  const countEl = document.getElementById('manage-count');
  const searchInput = document.getElementById('manage-search');
  const filterButtons = Array.from(document.querySelectorAll('[data-filter-category]'));

  const statTotal = document.getElementById('stat-total');
  const statAvailable = document.getElementById('stat-available');
  const statFeatured = document.getElementById('stat-featured');

  const deleteModal = document.getElementById('delete-modal');
  const deleteModalCopy = document.getElementById('delete-modal-copy');
  const confirmDeleteBtn = document.getElementById('confirm-delete-btn');

  if (!form || !tbody) return;

  let items = [];
  let activeCategory = 'All';
  let searchQuery = '';
  let pendingDeleteId = null;
  let bannerTimer = null;

  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

  function showBanner(message, type) {
    if (!banner) return;
    clearTimeout(bannerTimer);
    banner.textContent = message;
    banner.className = 'manage-banner ' + (type === 'error' ? 'manage-banner--error' : 'manage-banner--success');
    banner.hidden = false;
    bannerTimer = setTimeout(() => {
      banner.hidden = true;
    }, 5000);
  }

  function showFormError(message) {
    formError.textContent = message;
    formError.hidden = false;
  }

  function clearFormError() {
    formError.textContent = '';
    formError.hidden = true;
  }

  function updateImagePreview(src) {
    const clean = (src || '').trim();
    if (!clean) {
      previewImg.hidden = true;
      previewImg.removeAttribute('src');
      previewPlaceholder.hidden = false;
      previewPlaceholder.textContent = 'Preview';
      return;
    }
    previewImg.onload = () => {
      previewImg.hidden = false;
      previewPlaceholder.hidden = true;
    };
    previewImg.onerror = () => {
      previewImg.hidden = true;
      previewPlaceholder.hidden = false;
      previewPlaceholder.textContent = 'No image';
    };
    previewImg.src = clean;
  }

  function updateStats() {
    statTotal.textContent = String(items.length);
    statAvailable.textContent = String(items.filter((item) => item.isAvailable !== false).length);
    statFeatured.textContent = String(items.filter((item) => item.isFeatured === true).length);
  }

  function getFilteredItems() {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery = !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }

  function renderTable() {
    const filtered = getFilteredItems();

    if (items.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="manage-table__state">No menu items found in the database. Use the form above to add one.</td></tr>';
      countEl.textContent = '0 items';
      return;
    }

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="manage-table__state">No items match the current filter or search query.</td></tr>';
      countEl.textContent = `Showing 0 of ${items.length} items`;
      return;
    }

    tbody.innerHTML = filtered.map((item) => {
      const id = escapeHTML(item._id);
      const name = escapeHTML(item.name);
      const category = escapeHTML(item.category);
      const price = escapeHTML(item.price);
      const description = escapeHTML(item.description);
      const imageHtml = item.image
        ? `<img src="${escapeHTML(item.image)}" alt="${name}" loading="lazy" />`
        : '<span>ACC</span>';

      const statusBadges = [
        item.isAvailable !== false
          ? '<span class="badge badge--available">Available</span>'
          : '<span class="badge badge--unavailable">Unavailable</span>'
      ];
      if (item.isFeatured) {
        statusBadges.push('<span class="badge badge--featured">Featured</span>');
      }

      return `
        <tr data-item-id="${id}">
          <td>
            <div class="item-cell">
              <div class="item-cell__thumb">${imageHtml}</div>
              <div>
                <div class="item-cell__name">${name}</div>
                <div class="item-cell__desc">${description}</div>
              </div>
            </div>
          </td>
          <td><span class="badge badge--category">${category}</span></td>
          <td class="price-cell">${price} EGP</td>
          <td><div class="badge-group">${statusBadges.join('')}</div></td>
          <td>
            <div class="row-actions">
              <button class="row-btn row-btn--edit" type="button" data-action="edit" data-id="${id}">Edit</button>
              <button class="row-btn row-btn--delete" type="button" data-action="delete" data-id="${id}">Delete</button>
            </div>
          </td>
        </tr>`;
    }).join('');

    countEl.textContent = filtered.length === items.length
      ? `Showing all ${items.length} items`
      : `Showing ${filtered.length} of ${items.length} items`;
  }

  function resetToCreateMode() {
    form.reset();
    idInput.value = '';
    availableInput.checked = true;
    featuredInput.checked = false;
    formCard.classList.remove('is-editing');
    formEyebrow.textContent = 'Create';
    formHeading.textContent = 'Add a new menu item';
    submitBtn.textContent = 'Add menu item';
    cancelEditBtn.hidden = true;
    clearFormError();
    updateImagePreview('');
  }

  function enterEditMode(item) {
    idInput.value = item._id;
    nameInput.value = item.name || '';
    categoryInput.value = item.category || 'Coffee';
    priceInput.value = item.price != null ? String(item.price) : '';
    imageInput.value = item.image || '';
    descriptionInput.value = item.description || '';
    availableInput.checked = item.isAvailable !== false;
    featuredInput.checked = Boolean(item.isFeatured);

    formCard.classList.add('is-editing');
    formEyebrow.textContent = 'Editing';
    formHeading.textContent = `Edit "${item.name}"`;
    submitBtn.textContent = 'Save changes';
    cancelEditBtn.hidden = false;
    clearFormError();
    updateImagePreview(item.image);

    formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    nameInput.focus();
  }

  function openDeleteModal(item) {
    pendingDeleteId = item._id;
    deleteModalCopy.textContent = `Are you sure you want to permanently delete "${item.name}" (${item.price} EGP)? This action cannot be undone.`;
    deleteModal.hidden = false;
    confirmDeleteBtn.focus();
  }

  function closeDeleteModal() {
    pendingDeleteId = null;
    deleteModal.hidden = true;
    confirmDeleteBtn.disabled = false;
    confirmDeleteBtn.textContent = 'Delete item';
  }

  function extractErrorMessage(error) {
    if (error && error.data && Array.isArray(error.data.details) && error.data.details.length) {
      return error.data.details.join(' ');
    }
    return (error && error.message) || 'Something went wrong. Please try again.';
  }

  async function loadItems() {
    try {
      const data = await window.ACCApi.getMenu();
      items = Array.isArray(data) ? data : [];
      updateStats();
      renderTable();
    } catch (error) {
      tbody.innerHTML = `<tr><td colspan="5" class="manage-table__state">${escapeHTML(extractErrorMessage(error))}</td></tr>`;
      countEl.textContent = 'Failed to load items';
      showBanner(extractErrorMessage(error), 'error');
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFormError();

    const payload = {
      name: nameInput.value.trim(),
      category: categoryInput.value,
      price: Number(priceInput.value),
      image: imageInput.value.trim(),
      description: descriptionInput.value.trim(),
      isAvailable: availableInput.checked,
      isFeatured: featuredInput.checked
    };

    if (!payload.name) {
      showFormError('Please enter an item name.');
      nameInput.focus();
      return;
    }
    if (!Number.isFinite(payload.price) || payload.price <= 0) {
      showFormError('Please enter a valid price greater than 0.');
      priceInput.focus();
      return;
    }
    if (!payload.image) {
      showFormError('Please enter an image path or URL.');
      imageInput.focus();
      return;
    }
    if (!payload.description) {
      showFormError('Please enter a short description.');
      descriptionInput.focus();
      return;
    }

    const editingId = idInput.value.trim();
    const isEditing = Boolean(editingId);

    submitBtn.disabled = true;
    submitBtn.textContent = isEditing ? 'Saving...' : 'Adding...';

    try {
      if (isEditing) {
        const updated = await window.ACCApi.updateMenuItem(editingId, payload);
        showBanner(`Updated "${updated.name}" successfully.`, 'success');
      } else {
        const created = await window.ACCApi.createMenuItem(payload);
        showBanner(`Added "${created.name}" to the menu.`, 'success');
      }
      resetToCreateMode();
      await loadItems();
    } catch (error) {
      showFormError(extractErrorMessage(error));
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = idInput.value ? 'Save changes' : 'Add menu item';
    }
  });

  resetBtn.addEventListener('click', (event) => {
    event.preventDefault();
    resetToCreateMode();
  });

  cancelEditBtn.addEventListener('click', () => {
    resetToCreateMode();
  });

  imageInput.addEventListener('input', () => {
    updateImagePreview(imageInput.value);
  });

  tbody.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const item = items.find((entry) => entry._id === btn.dataset.id);
    if (!item) return;

    if (btn.dataset.action === 'edit') {
      enterEditMode(item);
    } else if (btn.dataset.action === 'delete') {
      openDeleteModal(item);
    }
  });

  confirmDeleteBtn.addEventListener('click', async () => {
    if (!pendingDeleteId) return;
    const targetId = pendingDeleteId;
    const targetItem = items.find((entry) => entry._id === targetId);

    confirmDeleteBtn.disabled = true;
    confirmDeleteBtn.textContent = 'Deleting...';

    try {
      await window.ACCApi.deleteMenuItem(targetId);
      if (idInput.value === targetId) {
        resetToCreateMode();
      }
      closeDeleteModal();
      showBanner(`Deleted "${targetItem ? targetItem.name : 'item'}" from the menu.`, 'success');
      await loadItems();
    } catch (error) {
      closeDeleteModal();
      showBanner(extractErrorMessage(error), 'error');
    }
  });

  deleteModal.addEventListener('click', (event) => {
    if (event.target.hasAttribute('data-close-modal')) {
      closeDeleteModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !deleteModal.hidden) {
      closeDeleteModal();
    }
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.filterCategory;
      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
      renderTable();
    });
  });

  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    renderTable();
  });

  const yearEl = document.querySelector('[data-current-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  loadItems();
})();
