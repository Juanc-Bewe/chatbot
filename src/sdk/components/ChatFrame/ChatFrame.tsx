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
  const [isAnimatingIn, setIsAnimatingIn] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  /**
   * Effect to handle iframe visibility animations
   */
  useEffect(() => {
    console.log("changed", { open, mounted });
    if (open) {
      console.log("enter here is open");
      // Show iframe immediately but in hidden state
      setMounted(true);
      setIsAnimatingIn(false);

      // Start animation after a small delay to ensure DOM is ready
      setTimeout(() => {
        setIsAnimatingIn(true);
      }, 10);
    } else if (mounted) {
      console.log("enter here mounted");
      // Start exit animation
      setIsAnimatingIn(false);

      // Remove from DOM after animation completes
      setTimeout(() => {
        setMounted(false);
      }, 300); // Match animation duration
    }
  }, [open, mounted]);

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

    // Add animation state classes
    if (isAnimatingIn) {
      classes.push("animating-in");
    } else {
      // Add exit animation based on position
      if (position.vertical === "top") {
        classes.push("animating-out-top");
      } else {
        classes.push("animating-out-bottom");
      }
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

    // Add hidden class if not open
    if (!open) {
      classes.push("hidden");
    }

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
      title="Chat Interface"
      allow="camera; microphone; fullscreen"
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
    />
  );
};

export default ChatIframe;
