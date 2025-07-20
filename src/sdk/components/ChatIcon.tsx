import type React from 'react';

/**
 * Chat icon component providing professional SVG icons for the chat button
 * @param props - Icon props
 * @returns JSX element representing a chat icon
 */
export const ChatIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 26,
  color = 'currentColor',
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
      d="M20 2H4C2.9 2 2.01 2.9 2.01 4L2 22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM6 9H18V11H6V9ZM14 14H6V12H14V12ZM18 8H6V6H18V8Z"
      fill={color}
      style={{
        vectorEffect: 'non-scaling-stroke',
      }}
    />
  </svg>
);

export default ChatIcon;
