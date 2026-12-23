import '@testing-library/jest-dom/vitest';

// jsdom has no media queries or modal dialogs, so the tests use small stand-ins.
window.matchMedia = () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} });

HTMLDialogElement.prototype.showModal = function showModal() {
  this.open = true;
};

HTMLDialogElement.prototype.close = function close() {
  this.open = false;
};
