import { container } from '../state';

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