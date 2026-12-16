/**
 * Shared API client for Alex Coffee Corner.
 * Set window.ACC_API_BASE_URL before this file if the backend is hosted elsewhere.
 */
(function (global) {
  'use strict';

  var API_BASE_URL = (global.ACC_API_BASE_URL || '').replace(/\/$/, '');

  function buildUrl(path, query) {
    var url = API_BASE_URL + (path.charAt(0) === '/' ? path : '/' + path);
    if (!query) return url;
    var params = new URLSearchParams();
    Object.keys(query).forEach(function (key) {
      var value = query[key];
      if (value !== undefined && value !== null && value !== '') {
        params.set(key, String(value));
      }
    });
    var suffix = params.toString();
    return suffix ? url + (url.indexOf('?') === -1 ? '?' : '&') + suffix : url;
  }

  function apiPath(path, query) {
    var url = buildUrl(path, query);
    return API_BASE_URL ? url.slice(API_BASE_URL.length) : url;
  }

  async function request(path, options) {
    var config = Object.assign({ method: 'GET', headers: {} }, options || {});
    config.headers = Object.assign({ Accept: 'application/json' }, config.headers);
    if (config.body && typeof config.body !== 'string') {
      config.headers['Content-Type'] = 'application/json';
      config.body = JSON.stringify(config.body);
    }

    var response;
    try {
      response = await fetch(buildUrl(path), config);
    } catch (error) {
      var networkError = new Error('Unable to connect to the server. Please check your connection and try again.');
      networkError.cause = error;
      networkError.status = 0;
      throw networkError;
    }

    var payload = null;
    var contentType = response.headers.get('content-type') || '';
    if (response.status !== 204) {
      if (contentType.indexOf('application/json') !== -1) {
        payload = await response.json().catch(function () { return null; });
      } else {
        payload = await response.text().catch(function () { return ''; });
      }
    }

    if (!response.ok) {
      var message = payload && typeof payload === 'object' && (payload.message || payload.error);
      var apiError = new Error(message || ('Request failed with status ' + response.status));
      apiError.status = response.status;
      apiError.data = payload;
      throw apiError;
    }

    return payload;
  }

  global.ACCApi = {
    request: request,
    getMenu: function (filters) {
      return request(apiPath('/api/menu', filters));
    },
    getMenuItem: function (id) {
      if (id === undefined || id === null || id === '') {
        return Promise.reject(new Error('A menu item ID is required.'));
      }
      return request('/api/menu/' + encodeURIComponent(id));
    },
    createMenuItem: function (item) {
      if (!item || typeof item !== 'object') {
        return Promise.reject(new Error('Menu item details are required.'));
      }
      return request('/api/menu', { method: 'POST', body: item });
    },
    updateMenuItem: function (id, item) {
      if (id === undefined || id === null || id === '') {
        return Promise.reject(new Error('A menu item ID is required.'));
      }
      if (!item || typeof item !== 'object') {
        return Promise.reject(new Error('Menu item details are required.'));
      }
      return request('/api/menu/' + encodeURIComponent(id), { method: 'PUT', body: item });
    },
    deleteMenuItem: function (id) {
      if (id === undefined || id === null || id === '') {
        return Promise.reject(new Error('A menu item ID is required.'));
      }
      return request('/api/menu/' + encodeURIComponent(id), { method: 'DELETE' });
    },
    createReservation: function (reservation) {
      if (!reservation || typeof reservation !== 'object') {
        return Promise.reject(new Error('Reservation details are required.'));
      }
      return request('/api/reservations', { method: 'POST', body: reservation });
    },
    getReservations: function (filters) {
      return request(apiPath('/api/reservations', filters));
    },
    cancelReservation: function (id) {
      if (id === undefined || id === null || id === '') {
        return Promise.reject(new Error('A reservation ID is required.'));
      }
      return request('/api/reservations/' + encodeURIComponent(id) + '/cancel', { method: 'PATCH' });
    }
  };
})(window);
