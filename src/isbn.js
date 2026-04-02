'use strict';

function stripIsbn(value) {
  return String(value).replace(/[^0-9X]/gi, '');
}

module.exports = { stripIsbn };
