import type React from 'react';
import { useState, useEffect } from 'react';
import type { ChatWidgetProps } from '../types';
import { PositionUtils } from '../utils';
import { Button } from './Button';
import { toggleIframeVisibility, getState } from '../core/state';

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
 * Iframe component that displays content from localhost:3070
 * @param props - Iframe props
 * @returns JSX element representing the iframe
 */
const ChatIframe: React.FC<{ isVisible: boolean; position: any }> = ({ 
  isVisible,
  position
}) => {
  const [shouldRender, setShouldRender] = useState(false);
  const [isAnimatingIn, setIsAnimatingIn] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    if (isVisible) {
      // Show iframe immediately but in hidden state
      setShouldRender(true);
      setIsAnimatingIn(false);

      // Start animation after a small delay to ensure DOM is ready
      setTimeout(() => {
        setIsAnimatingIn(true);
      }, 10);
    } else if (shouldRender) {
      // Start exit animation
      setIsAnimatingIn(false);

      // Remove from DOM after animation completes
      setTimeout(() => {
        setShouldRender(false);
      }, 300); // Match animation duration
    }
  }, [isVisible, shouldRender]);

  // Handle window resize for responsive behavior
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!shouldRender) return null;

  // Calculate dynamic styles based on position and visibility
  const getIframeStyles = (): React.CSSProperties => {
    const triggerSize = 60; // Size of the button
    const gap = 10; // Gap between button and iframe

    // Responsive values based on current window size
    const isSmallScreen = windowSize.width <= 768;
    const isVerySmallScreen = windowSize.width <= 480;

    const offset = isSmallScreen ? 16 : 24;
    const width = isVerySmallScreen 
      ? 'calc(100vw - 24px)' 
      : isSmallScreen 
        ? 'min(350px, calc(100vw - 32px))'
        : '400px';
    const height = isVerySmallScreen 
      ? 'min(450px, 70vh)' 
      : isSmallScreen 
        ? '500px' 
        : '600px';
    
    const baseStyles: React.CSSProperties = {
      position: 'fixed',
      width,
      height,
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 999,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
      border: 'none',
      transition: 'all 0.3s ease-in-out',
      pointerEvents: isVisible ? 'auto' : 'none',
    };

    // Handle transform and opacity based on animation state
    if (isAnimatingIn) {
      // Visible state - final position
      baseStyles.transform = 'translateY(0)';
      baseStyles.opacity = 1;
    } else {
      // Hidden state - animate from direction based on button position
      const vertical = position.vertical;
      baseStyles.transform = vertical === 'top' ? 'translateY(-100%)' : 'translateY(100%)';
      baseStyles.opacity = 0;
    }

    // Handle positioning relative to button
    if (position.vertical === 'bottom') {
      baseStyles.bottom = `${offset + triggerSize + gap}px`;
    } else if (position.vertical === 'top') {
      baseStyles.top = `${offset + triggerSize + gap}px`;
    }

    if (position.horizontal === 'right') {
      baseStyles.right = `${offset}px`;
    } else if (position.horizontal === 'left') {
      baseStyles.left = `${offset}px`;
    }

    return baseStyles;
  };

  return (
    <iframe
      src="http://localhost:3070"
      style={getIframeStyles()}
      title="Chat Interface"
      allow="camera; microphone; fullscreen"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
};

/**
 * Main Chat Widget component that renders the chat interface
 * @param props - Chat widget props containing configuration
 * @returns JSX element representing the chat widget interface
 */
export const ChatWidget: React.FC<ChatWidgetProps> = ({ config }) => {
  // Local state to trigger re-renders when iframe visibility changes
  const [iframeVisible, setIframeVisible] = useState(false);

  /**
   * Handles button click events for the chat widget
   * Toggles the iframe visibility and updates local state
   * @returns void
   */
  const handleButtonClick = (): void => {
    console.log('Chat button clicked!');
    const newVisibility = toggleIframeVisibility();
    setIframeVisible(newVisibility);
    console.log(`Iframe visibility toggled: ${newVisibility}`);
  };

  // Sync local state with global state on mount
  useEffect(() => {
    const currentState = getState();
    setIframeVisible(currentState.isIframeVisible);
  }, []);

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
        ariaLabel={iframeVisible ? "Close chat widget" : "Open chat widget"}
      />
      <ChatIframe
        isVisible={iframeVisible}
        position={buttonPosition}
      />
      {/* Other React components will be added here */}
    </div>
  );
};
