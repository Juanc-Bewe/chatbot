import { container } from '../state';

/**
 * Opens the chat frame by dispatching an event
 * ChatWidget listens to this event and updates its internal state
 * @returns void
 */
export const open = (): void => {
  if (!container) {
    console.error('Container not found');
    return;
  }

  const event = new CustomEvent('chatsdk:open', {
    detail: { timestamp: Date.now() },
  });
  document.dispatchEvent(event);
  console.log('📱 SDK open() called - event dispatched');
};

/**
 * Closes the chat frame by dispatching an event
 * ChatWidget listens to this event and updates its internal state
 * @returns void
 */
export const close = (): void => {
  if (!container) {
    console.error('Container not found');
    return;
  }

  const event = new CustomEvent('chatsdk:close', {
    detail: { timestamp: Date.now() },
  });
  document.dispatchEvent(event);
  console.log('📱 SDK close() called - event dispatched');
};

/**
 * Toggles the chat frame visibility by dispatching an event
 * ChatWidget listens to this event and updates its internal state
 * @returns void
 */
export const toggle = (): void => {
  if (!container) {
    console.error('Container not found');
    return;
  }

  const event = new CustomEvent('chatsdk:toggle', {
    detail: { timestamp: Date.now() },
  });
  document.dispatchEvent(event);
  console.log('📱 SDK toggle() called - event dispatched');
};

/**
 * Shows the chat widget by setting its display style to 'block'
 * @returns void
 */
export const show = (): void => {
  if (!container) {
    console.error('Container not found');
    return;
  }
  container.style.display = 'block';
};

/**
 * Hides the chat widget by setting its display style to 'none'
 * @returns void
 */
export const hide = (): void => {
  if (!container) {
    console.error('Container not found');
    return;
  }
  container.style.display = 'none';
};
