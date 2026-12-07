'use strict';

function toggleTheme(current) {
  return current === 'light' ? 'dark' : 'light';
}

module.exports = { toggleTheme };
