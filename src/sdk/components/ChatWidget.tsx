import { useState, useEffect } from 'preact/hooks';
import { ChatIframe } from './ChatFrame';
import type { ChatWidgetProps } from '../types';
import { FloatingButton } from './FloatingButton';
import { PositionUtils } from '../utils';

/**
 * Dispatches a user-facing chat event
 * @param eventType - The type of event to dispatch
 * @param isOpen - Current open state of the frame
 */
const dispatchChatEvent = (eventType: string, isOpen: boolean): void => {
  const event = new CustomEvent(eventType, {
    detail: {
      isOpen,
      timestamp: Date.now(),
      widgetId: 'chatsdk-container',
    },
  });
  document.dispatchEvent(event);
  console.log(`🔥 Event dispatched: ${eventType}`, { isOpen });
};

/**
 * Main chat widget component that manages the floating button and chat frame
 * Provides the complete chat interface with configurable positioning and styling
 * @param props - Chat widget props containing configuration
 * @returns JSX element representing the complete chat widget
 */
export const ChatWidget = ({ config }: ChatWidgetProps) => {
  // State to manage chat frame visibility
  const [isFrameOpen, setIsFrameOpen] = useState(false);

  // Listen for SDK events and update internal state
  useEffect(() => {
    const handleSDKOpen = (): void => {
      setIsFrameOpen(true);
      dispatchChatEvent('chat:opened', true);
      console.log('Chat frame opened via SDK');
    };

    const handleSDKClose = (): void => {
      setIsFrameOpen(false);
      dispatchChatEvent('chat:closed', false);
      console.log('Chat frame closed via SDK');
    };

    const handleSDKToggle = (): void => {
      setIsFrameOpen((prevState) => {
        const newState = !prevState;
        dispatchChatEvent(newState ? 'chat:opened' : 'chat:closed', newState);
        console.log(`Chat frame toggled via SDK: ${newState ? 'opened' : 'closed'}`);
        return newState;
      });
    };

    // Listen to SDK internal events
    document.addEventListener('chatsdk:open', handleSDKOpen);
    document.addEventListener('chatsdk:close', handleSDKClose);
    document.addEventListener('chatsdk:toggle', handleSDKToggle);

    return () => {
      document.removeEventListener('chatsdk:open', handleSDKOpen);
      document.removeEventListener('chatsdk:close', handleSDKClose);
      document.removeEventListener('chatsdk:toggle', handleSDKToggle);
    };
  }, []);

  // Set default configuration values
  const defaultConfig = {
    position: { vertical: 'bottom', horizontal: 'right' },
    isVisible: true,
    ...config,
  };

  /**
   * Handles button click events for the chat widget
   * Toggles the chat frame visibility and dispatches user-facing events
   */
  const handleButtonClick = (): void => {
    console.log('Chat button clicked!');
    setIsFrameOpen((prevState) => {
      const newState = !prevState;
      dispatchChatEvent(newState ? 'chat:opened' : 'chat:closed', newState);
      console.log(`Chat frame ${newState ? 'opened' : 'closed'}`);
      return newState;
    });
  };

  // Normalize position configuration for consistent positioning
  const buttonPosition = PositionUtils.normalize(config.position);

  if (!defaultConfig.isVisible) {
    return null;
  }

  return (
    <>
      <FloatingButton
        position={buttonPosition}
        onClick={handleButtonClick}
        backgroundColor={config.triggerColor}
        size={config.size}
        iconUrl={config.triggerIconUrl}
        ariaLabel={isFrameOpen ? 'Close chat widget' : 'Open chat widget'}
      />

      <ChatIframe open={isFrameOpen} position={buttonPosition} />
    </>
  );
};
