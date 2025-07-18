import { useState } from "react";
import { ChatIframe } from "./ChatFrame";
import type { ChatWidgetProps } from "../types";
import { FloatingButton } from "./FloatingButton";
import { PositionUtils } from "../utils";
import { useIconRenderer } from "../hooks";

/**
 * Main chat widget component that manages the floating button and chat frame
 * Provides the complete chat interface with configurable positioning and styling
 * @param props - Chat widget props containing configuration
 * @returns JSX element representing the complete chat widget
 */
export const ChatWidget = ({ config }: ChatWidgetProps) => {
  // State to manage chat frame visibility
  const [isFrameOpen, setIsFrameOpen] = useState(false);

  // Set default configuration values
  const defaultConfig = {
    position: { vertical: "bottom", horizontal: "right" },
    isVisible: true,
    ...config,
  };

  // Use custom hook for icon rendering
  const icon = useIconRenderer(config.triggerIconUrl);

  /**
   * Handles button click events for the chat widget
   * Toggles the chat frame visibility when the floating button is clicked
   */
  const handleButtonClick = (): void => {
    console.log("Chat button clicked!");
    setIsFrameOpen((prevState) => !prevState);
    console.log(`Chat frame ${!isFrameOpen ? "opened" : "closed"}`);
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
        icon={icon}
        ariaLabel={isFrameOpen ? "Close chat widget" : "Open chat widget"}
      />

      <ChatIframe open={isFrameOpen} position={buttonPosition} />
    </>
  );
};
