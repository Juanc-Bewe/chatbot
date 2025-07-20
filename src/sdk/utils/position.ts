import type { Position, PositionObject, PositionShortcut } from '../types/config';

/**
 * Utility functions for working with position configurations
 */
export const PositionUtils = {
  /**
   * Converts any position format to PositionObject
   * @param position - Position in any supported format
   * @returns Normalized PositionObject
   * @example
   * ```typescript
   * const pos1 = PositionUtils.normalize('top-left');
   * // Returns: { vertical: 'top', horizontal: 'left' }
   *
   * const pos2 = PositionUtils.normalize({ vertical: 'bottom', horizontal: 'right' });
   * // Returns: { vertical: 'bottom', horizontal: 'right' }
   * ```
   */
  normalize: (position?: Position): PositionObject => {
    const defaultPosition: PositionObject = { vertical: 'bottom', horizontal: 'right' };

    if (!position) {
      return defaultPosition;
    }

    // Already in object format
    if (typeof position === 'object') {
      return position;
    }

    // Convert string format to object
    const positionMap: Record<PositionShortcut, PositionObject> = {
      'bottom-right': { vertical: 'bottom', horizontal: 'right' },
      'bottom-left': { vertical: 'bottom', horizontal: 'left' },
      'top-right': { vertical: 'top', horizontal: 'right' },
      'top-left': { vertical: 'top', horizontal: 'left' },
    };

    return positionMap[position] || defaultPosition;
  },

  /**
   * Converts PositionObject to string shortcut if possible
   * @param position - PositionObject to convert
   * @returns PositionShortcut string or null if no shortcut exists
   * @example
   * ```typescript
   * const shortcut = PositionUtils.toShortcut({ vertical: 'top', horizontal: 'left' });
   * // Returns: 'top-left'
   * ```
   */
  toShortcut: (position: PositionObject): PositionShortcut | null => {
    const shortcutMap: Record<string, PositionShortcut> = {
      'bottom-right': 'bottom-right',
      'bottom-left': 'bottom-left',
      'top-right': 'top-right',
      'top-left': 'top-left',
    };

    const key = `${position.vertical}-${position.horizontal}`;
    return shortcutMap[key] || null;
  },

  /**
   * Validates if a position configuration is valid
   * @param position - Position to validate
   * @returns true if valid, false otherwise
   * @example
   * ```typescript
   * const isValid = PositionUtils.isValid('bottom-right'); // true
   * const isInvalid = PositionUtils.isValid('invalid-pos'); // false
   * ```
   */
  isValid: (position: any): position is Position => {
    if (!position) return false;

    if (typeof position === 'string') {
      return ['bottom-right', 'bottom-left', 'top-right', 'top-left'].includes(position);
    }

    if (typeof position === 'object') {
      return (
        position.vertical &&
        position.horizontal &&
        ['top', 'bottom'].includes(position.vertical) &&
        ['left', 'right'].includes(position.horizontal)
      );
    }

    return false;
  },
} as const;
