/**
 * Vertical position options for widget placement
 */
export type VerticalPosition = 'top' | 'bottom';

/**
 * Horizontal position options for widget placement
 */
export type HorizontalPosition = 'left' | 'right';

/**
 * Position object format for granular control over widget placement
 */
export interface PositionObject {
  /** Vertical positioning of the widget */
  vertical: VerticalPosition;
  /** Horizontal positioning of the widget */
  horizontal: HorizontalPosition;
}

/**
 * Predefined position shortcuts for common placement scenarios
 */
export type PositionShortcut = 
  | 'bottom-right'
  | 'bottom-left'
  | 'top-right'
  | 'top-left';

/**
 * Complete position configuration type supporting both object and string formats
 */
export type Position = PositionObject | PositionShortcut;

/**
 * Configuration interface for the Chat SDK initialization and behavior
 * @example
 * ```typescript
 * const config: SDKConfig = {
 *   apiKey: 'your-api-key',
 *   triggerColor: '#007bff',
 *   position: {
 *     vertical: 'bottom',
 *     horizontal: 'right'
 *   }
 * };
 * 
 * // Or use convenient string format
 * const configAlt: SDKConfig = {
 *   apiKey: 'your-api-key',
 *   triggerColor: '#ff6b35',
 *   position: 'top-left'
 * };
 * ```
 */
export interface SDKConfig {
  /** Optional API key for authentication with the chat service */
  apiKey?: string;
  /** Color of the chat widget trigger button (CSS color value: hex, rgb, hsl, or named color) */
  triggerColor?: string;
  /** URL for a custom trigger button icon image. If not provided, the default SVG icon will be used */
  triggerIconUrl?: string;
  /**
   * Position of the chat widget on the screen
   * Supports both object format for flexibility and string format for convenience
   * @example
   * ```typescript
   * // Object format (recommended for granular control)
   * position: { vertical: 'top', horizontal: 'left' }
   *
   * // String format (convenient for common positions)
   * position: 'bottom-right'
   * ```
   */
  position?: Position;
  /** Additional configuration properties for extensibility */
  // biome-ignore lint/suspicious/noExplicitAny: <>
  [key: string]: any;
}


