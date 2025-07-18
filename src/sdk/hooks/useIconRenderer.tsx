import { useState, useEffect } from "react";
import { ChatIcon } from "../components/ChatIcon";

/**
 * Custom hook for managing chat widget icon rendering
 * Handles both custom image URLs and fallback to default icon
 * @param triggerIconUrl - Optional URL for custom trigger icon
 * @returns React node representing the appropriate icon
 */
export const useIconRenderer = (triggerIconUrl?: string): React.ReactNode => {
  // State to track if custom icon failed to load
  const [iconLoadError, setIconLoadError] = useState(false);

  // Reset icon error state when triggerIconUrl changes
  useEffect(() => {
    setIconLoadError(false);
  }, [triggerIconUrl]);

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
