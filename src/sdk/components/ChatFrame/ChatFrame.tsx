import type React from "react";
import { useState, useEffect } from "react";
import "./chat-frame.css";

/**
 * Props interface for the ChatIframe component
 * @interface ChatIframeProps
 */
export interface ChatIframeProps {
  /** Whether the iframe should be open */
  open: boolean;
  /** Position configuration for the iframe */
  position: {
    vertical: "top" | "bottom";
    horizontal: "left" | "right";
  };
}

/**
 * Iframe component that displays content from localhost:3070
 * @param props - ChatIframe props containing open state and position
 * @returns JSX element representing the iframe
 */
export const ChatIframe: React.FC<ChatIframeProps> = ({
  open,
  position,
}) => {
  const [mounted, setMounted] = useState(false);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  /**
   * Effect to handle iframe mounting and animation timing
   */
  useEffect(() => {
    if (open) {
      // Mount immediately when opening
      setMounted(true);
      setShouldAnimate(false);

      // Start animation after a small delay to ensure DOM is ready and initial state is applied
      setTimeout(() => {
        setShouldAnimate(true);
      }, 10);
    } else {
      // Start exit animation immediately
      setShouldAnimate(false);
    }
  }, [open]);

  /**
   * Handles transition end events to unmount iframe after exit animation
   * @param e - Transition event
   */
  const handleTransitionEnd = (e: React.TransitionEvent) => {
    // Only unmount after exit animation completes
    if (!open && e.propertyName === 'transform') {
      setMounted(false);
    }
  };

  /**
   * Effect to handle window resize for responsive behavior
   */
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!mounted) return null;

  /**
   * Generates CSS class names based on component state
   * @returns String of CSS class names
   */
  const getClassNames = (): string => {
    const classes = ["chat-iframe"];

    // Add animation state - only open when both open=true AND shouldAnimate=true
    if (open && shouldAnimate) {
      classes.push("open");
    } else {
      classes.push("closed");
    }

    // Add size classes based on window width
    if (windowSize.width <= 480) {
      classes.push("size-very-small");
    } else if (windowSize.width <= 768) {
      classes.push("size-small");
    } else {
      classes.push("size-normal");
    }

    // Add position classes
    classes.push(`position-${position.vertical}-${position.horizontal}`);

    return classes.join(" ");
  };

  /**
   * Generates CSS custom properties for dynamic positioning
   * @returns CSS custom properties object
   */
  const getCSSProperties = (): React.CSSProperties => {
    const triggerSize = 60; // Size of the button
    const gap = 10; // Gap between button and iframe
    const offset = windowSize.width <= 768 ? 16 : 24;

    return {
      "--chat-top-offset": `${offset + triggerSize + gap}px`,
      "--chat-bottom-offset": `${offset + triggerSize + gap}px`,
      "--chat-left-offset": `${offset}px`,
      "--chat-right-offset": `${offset}px`,
    } as React.CSSProperties;
  };

  return (
    <iframe
      src="http://localhost:3070"
      className={getClassNames()}
      style={getCSSProperties()}
      onTransitionEnd={handleTransitionEnd}
      title="Chat Interface"
      allow="camera; microphone; fullscreen"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
};

export default ChatIframe;
