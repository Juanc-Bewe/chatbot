import { useState } from "react";
import { ChatIcon } from "../components/ChatIcon";

/**
 * Props interface for the IconRenderer component
 */
interface IconRendererProps {
  /** Optional URL for custom trigger icon */
  triggerIconUrl?: string;
}

/**
 * Utility component for rendering chat widget icons
 * Handles custom image URLs with fallback to default icon
 * @param props - Icon renderer props
 * @returns JSX element representing the appropriate icon
 */
export const IconRenderer = ({ triggerIconUrl }: IconRendererProps) => {
  // State to track if custom icon failed to load
  const [iconLoadError, setIconLoadError] = useState(false);

  // Return custom image if URL provided and no error, otherwise default icon
  if (triggerIconUrl && !iconLoadError) {
    return (
      <img
        src={triggerIconUrl}
        alt="Chat"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          maxWidth: "30px",
          maxHeight: "30px",
        }}
        onError={() => {
          console.warn(
            "Failed to load custom trigger icon, falling back to default icon"
          );
          setIconLoadError(true);
        }}
      />
    );
  }

  return <ChatIcon />;
};