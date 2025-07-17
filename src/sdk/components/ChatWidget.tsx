import type React from 'react';
import type { ChatWidgetProps } from '../types';
import { PositionUtils } from '../utils';
import { Button } from './Button';

/**
 * Chat icon component providing professional SVG icons for the chat button
 * @param props - Icon props
 * @returns JSX element representing a chat icon
 */
const ChatIcon: React.FC<{ size?: number; color?: string }> = ({ 
  size = 24,
  color = 'currentColor'
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Chat icon"
  >
    <title>Chat icon</title>
    <path
      d="M20 2H4C2.9 2 2.01 2.9 2.01 4L2 22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM6 9H18V11H6V9ZM14 14H6V12H14V14ZM18 8H6V6H18V8Z"
      fill={color}
    />
  </svg>
);

/**
 * Main Chat Widget component that renders the chat interface
 * @param props - Chat widget props containing configuration
 * @returns JSX element representing the chat widget interface
 */
export const ChatWidget: React.FC<ChatWidgetProps> = ({ config }) => {
  /**
   * Handles button click events for the chat widget
   * @returns void
   */
  const handleButtonClick = (): void => {
    console.log('Chat button clicked!');
    // Your React component logic here
  };

  // Use the centralized position utility instead of custom logic
  const buttonPosition = PositionUtils.normalize(config.position);

  return (
    <div>
      <Button
        position={buttonPosition}
        onClick={handleButtonClick}
        primary={true}
        size="medium"
        backgroundColor={config.triggerColor}
        icon={<ChatIcon size={20} />}
        ariaLabel="Open chat widget"
      />
      {/* Other React components will be added here */}
    </div>
  );
};
