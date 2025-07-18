import './floating-button.css';
import type { PositionObject } from '../../types/config';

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
  /** Whether the button should use primary styling */
  primary?: boolean;
  /** Custom background color for the button */
  backgroundColor?: string;
  /** Size variant of the button */
  size?: 'small' | 'medium' | 'large';
  /** Icon content to display in the button (SVG, emoji, or text) */
  icon?: React.ReactNode;
  /** Accessibility label for screen readers */
  ariaLabel?: string;
  /** Click event handler function */
  onClick?: () => void;
}

/**
 * Floating circular button component with configurable positioning
 * Designed for chat widget triggers and similar floating actions
 * @param props - FloatingButton component props
 * @returns JSX element representing a floating circular button
 */
export const FloatingButton = ({
  position = { vertical: 'bottom', horizontal: 'right' },
  primary = true,
  size = 'medium',
  backgroundColor,
  icon = '💬', // Default chat icon
  ariaLabel = 'Open chat',
  ...props
}: FloatingButtonProps) => {
  const mode = primary ? 'floating-button--primary' : 'floating-button--secondary';
  const positionClass = `floating-button--${position.vertical}-${position.horizontal}`;
  
  // Create CSS custom property for background color only (no hover color)
  const buttonStyle = backgroundColor ? {
    '--button-bg-color': backgroundColor,
  } as React.CSSProperties : {};

  return (
    <button
      type="button"
      className={[
        'floating-button',
        `floating-button--${size}`,
        mode,
        positionClass
      ].filter(Boolean).join(' ')}
      style={buttonStyle}
      aria-label={ariaLabel}
      {...props}
    >
      {icon}
    </button>
  );
};
