import './floating-button.css';
import type { JSX } from 'preact';
import type { PositionObject } from '../../types/config';
import { IconRenderer } from '../../utils';

/**
 * Position configuration for the floating button
 * @deprecated Use PositionObject from '../types/config' instead
 */
export type FloatingButtonPosition = PositionObject;

/**
 * Props interface for the FloatingButton component
 */
interface FloatingButtonProps {
  /** Position configuration for the floating button */
  position?: PositionObject;
  /** Custom background color for the button */
  backgroundColor?: string;
  /** Size variant of the button */
  size?: 'small' | 'medium' | 'large';
  /** URL for custom icon image. If not provided, default ChatIcon will be used */
  iconUrl?: string;
  /** Accessibility label for screen readers */
  ariaLabel?: string;
  /** Click event handler function */
  onClick?: () => void;
}

/**
 * Floating circular button component with configurable positioning
 * Designed for chat widget triggers and similar floating actions
 * Uses white background with border by default, or custom background color when provided
 * @param props - FloatingButton component props
 * @returns JSX element representing a floating circular button
 */
export const FloatingButton = ({
  position = { vertical: 'bottom', horizontal: 'right' },
  size = 'medium',
  backgroundColor,
  iconUrl,
  ariaLabel = 'Open chat',
  ...props
}: FloatingButtonProps) => {
  console.log('backgroundColor', backgroundColor);
  const positionClass = `floating-button--${position.vertical}-${position.horizontal}`;

  // Create CSS custom property for background color when provided
  const buttonStyle = backgroundColor
    ? ({
        '--button-bg-color': backgroundColor,
        '--button-text-color': '#fff', // White text when custom background is used
      } as JSX.CSSProperties)
    : {};

  // Use IconRenderer to handle both custom images and default icon
  const buttonIcon = <IconRenderer triggerIconUrl={iconUrl} />;

  return (
    <button
      type="button"
      className={[
        'floating-button',
        `floating-button--${size}`,
        positionClass,
        backgroundColor ? 'floating-button--custom' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={buttonStyle}
      aria-label={ariaLabel}
      {...props}
    >
      {buttonIcon}
    </button>
  );
};
