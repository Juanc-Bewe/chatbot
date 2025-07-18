import React, { useState, useEffect } from "react";
import {
  debugState,
  destroy,
  getState,
  hide,
  init,
  show,
  open,
  close,
  toggle,
} from "../sdk";
import type { Position } from "../sdk/types/config";

// React lab/harness for development and testing SDK
function App() {
  const [logs, setLogs] = useState<string[]>([]);
  const [stateInfo, setStateInfo] = useState<any>(null);
  const [selectedPosition, setSelectedPosition] =
    useState<string>("bottom-right");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [iconUrl, setIconUrl] = useState<string>("");

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, `${timestamp}: ${message}`]);
  };

  // Event listeners for chat events
  useEffect(() => {
    const handleChatOpened = (event: Event) => {
      const customEvent = event as CustomEvent;
      addLog(`🔥 EVENT: chat:opened - ${JSON.stringify(customEvent.detail)}`);
    };

    const handleChatClosed = (event: Event) => {
      const customEvent = event as CustomEvent;
      addLog(`🔥 EVENT: chat:closed - ${JSON.stringify(customEvent.detail)}`);
    };

    // Add event listeners
    document.addEventListener("chat:opened", handleChatOpened);
    document.addEventListener("chat:closed", handleChatClosed);

    // Cleanup
    return () => {
      document.removeEventListener("chat:opened", handleChatOpened);
      document.removeEventListener("chat:closed", handleChatClosed);
    };
  }, []);

  // Main SDK functions
  const handleInit = (triggerColor?: string, position?: any) => {
    const colorToUse = triggerColor || selectedColor;
    const positionToUse = position || getPositionFromSelect(selectedPosition);

    addLog(
      `Calling init() with ${colorToUse} trigger color, ${JSON.stringify(
        positionToUse
      )} position${iconUrl ? `, and custom icon: ${iconUrl}` : ""}`
    );
    init({
      apiKey: "test-api-key",
      ...(colorToUse && { triggerColor: colorToUse }),
      position: positionToUse,
      ...(iconUrl && { triggerIconUrl: iconUrl }),
    });
    updateStateInfo();
  };

  const handleShow = () => {
    addLog("Calling show()");
    show();
  };

  const handleHide = () => {
    addLog("Calling hide()");
    hide();
  };

  // New SDK methods with events
  const handleOpen = () => {
    addLog("Calling open() - should dispatch events");
    open();
  };

  const handleClose = () => {
    addLog("Calling close() - should dispatch events");
    close();
  };

  const handleToggle = () => {
    addLog("Calling toggle() - should dispatch events");
    toggle();
  };

  const handleDestroy = () => {
    addLog("Calling destroy()");
    destroy();
    updateStateInfo();
  };

  // Position helper
  const getPositionFromSelect = (value: string): Position => {
    switch (value) {
      case "top-left":
        return "top-left";
      case "top-right":
        return "top-right";
      case "bottom-left":
        return "bottom-left";
      case "bottom-right":
        return "bottom-right";
      case "object-format":
        return { vertical: "top", horizontal: "left" };
      default:
        return "bottom-right";
    }
  };

  // Apply all changes (color and position)
  const handleApplyChanges = () => {
    const newPosition = getPositionFromSelect(selectedPosition);
    addLog(
      `Applying changes - Color: ${selectedColor}, Position: ${JSON.stringify(
        newPosition
      )}`
    );

    const currentState = getState();
    if (currentState.isInitialized) {
      addLog("Destroying current widget before applying changes");
      destroy();
    }

    addLog("Reinitializing with new configuration");
    handleInit();
  };

  const handleDebugState = () => {
    addLog("Debugging module state and memory...");
    const debug = debugState();
    addLog(
      `Debug result: isInitialized=${debug.isInitialized}, executionCount=${
        debug.executionCount
      }, container=${debug.container ? "present" : "null"}, root=${
        debug.root ? "present" : "null"
      }`
    );
    updateStateInfo();
  };

  const updateStateInfo = () => {
    const state = getState();
    setStateInfo({
      isInitialized: state.isInitialized,
      containerExists: !!document.getElementById("chatsdk-container"),
      containerElement: state.container ? "HTMLDivElement present" : null,
      reactRoot: state.root ? "React Root present" : null,
      timestamp: new Date().toLocaleTimeString(),
    });
  };

  const clearLogs = () => {
    setLogs([]);
    setStateInfo(null);
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Chat SDK Lab</h1>
      <p style={subtitleStyle}>
        Development harness for testing SDK functions and behaviors
      </p>

      {/* SDK Lifecycle */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>SDK Lifecycle</h2>
        <div
          style={{ ...buttonGridStyle, gridTemplateColumns: "repeat(2, 1fr)" }}
        >
          <button
            type="button"
            onClick={() => handleInit()}
            style={primaryButtonStyle}
          >
            Initialize SDK
          </button>
          <button
            type="button"
            onClick={handleDestroy}
            style={destructiveButtonStyle}
          >
            Destroy SDK
          </button>
        </div>
      </div>

      {/* Frame Control (Events) */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Frame Control (Events)</h2>
        <p style={helpTextStyle}>
          These methods dispatch events that external code can listen to. Same
          behavior as user clicks.
        </p>
        <div
          style={{ ...buttonGridStyle, gridTemplateColumns: "repeat(3, 1fr)" }}
        >
          <button
            type="button"
            onClick={handleOpen}
            style={secondaryButtonStyle}
          >
            Open Frame
          </button>
          <button
            type="button"
            onClick={handleClose}
            style={secondaryButtonStyle}
          >
            Close Frame
          </button>
          <button
            type="button"
            onClick={handleToggle}
            style={primaryButtonStyle}
          >
            Toggle Frame
          </button>
        </div>
      </div>

      {/* Legacy Widget Visibility */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Legacy Widget Visibility</h2>
        <p style={helpTextStyle}>
          Direct CSS display manipulation. No events dispatched.
        </p>
        <div
          style={{ ...buttonGridStyle, gridTemplateColumns: "repeat(2, 1fr)" }}
        >
          <button
            type="button"
            onClick={handleShow}
            style={secondaryButtonStyle}
          >
            Show Widget (CSS)
          </button>
          <button
            type="button"
            onClick={handleHide}
            style={secondaryButtonStyle}
          >
            Hide Widget (CSS)
          </button>
        </div>
      </div>

      {/* Widget Configuration */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Widget Configuration</h2>
        <p style={helpTextStyle}>
          Configuration changes require reinitialization. The widget will be
          destroyed and recreated.
        </p>

        {/* Appearance Settings */}
        <div style={{ ...subSectionStyle, marginBottom: "24px" }}>
          <h3 style={subSectionTitleStyle}>Appearance</h3>

          <div style={configRowStyle}>
            <label htmlFor="color-select" style={labelStyle}>
              Trigger Color
            </label>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <select
                id="color-select"
                value={selectedColor}
                onChange={(e) => {
                  setSelectedColor(e.target.value);
                  if (e.target.value === "default") {
                    setSelectedColor("");
                  }
                }}
                style={{ ...selectStyle, minWidth: "140px" }}
              >
                <option value="default">Default</option>
                <option value="#000000">Black</option>
                <option value="#007bff">Blue</option>
                <option value="#28a745">Green</option>
                <option value="#dc3545">Red</option>
                <option value="#6f42c1">Purple</option>
                <option value="#fd7e14">Orange</option>
                <option value="#20c997">Teal</option>
              </select>
              <input
                type="color"
                value={selectedColor || "#000000"}
                onChange={(e) => setSelectedColor(e.target.value)}
                style={colorInputStyle}
                title="Custom color picker"
              />
            </div>
          </div>

          <div style={configRowStyle}>
            <label htmlFor="icon-url-input" style={labelStyle}>
              Custom Icon URL
            </label>
            <input
              type="url"
              id="icon-url-input"
              value={iconUrl}
              onChange={(e) => setIconUrl(e.target.value)}
              style={{ ...inputStyle, flex: 1 }}
              placeholder="https://example.com/icon.png (optional)"
            />
          </div>
        </div>

        {/* Position Settings */}
        <div style={{ ...subSectionStyle, marginBottom: "24px" }}>
          <h3 style={subSectionTitleStyle}>Position</h3>

          <div style={configRowStyle}>
            <label htmlFor="position-select" style={labelStyle}>
              Widget Position
            </label>
            <select
              id="position-select"
              value={selectedPosition}
              onChange={(e) => setSelectedPosition(e.target.value)}
              style={{ ...selectStyle, minWidth: "160px" }}
            >
              <option value="bottom-right">Bottom Right</option>
              <option value="bottom-left">Bottom Left</option>
              <option value="top-right">Top Right</option>
              <option value="top-left">Top Left</option>
              <option value="object-format">Object Format (Demo)</option>
            </select>
          </div>
        </div>

        {/* Apply Changes */}
        <div style={{ borderTop: "1px solid #e4e4e7", paddingTop: "20px" }}>
          <button
            type="button"
            onClick={handleApplyChanges}
            style={applyButtonStyle}
          >
            Apply Configuration
          </button>
        </div>
      </div>

      {/* Debug Testing */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Debug Testing</h2>
        <button
          type="button"
          onClick={handleDebugState}
          style={secondaryButtonStyle}
        >
          Debug State
        </button>
      </div>

      {/* Logs */}
      <div style={sectionStyle}>
        <div style={logHeaderStyle}>
          <h3 style={sectionTitleStyle}>Test Logs</h3>
          <button onClick={clearLogs} style={secondaryButtonStyle}>
            Clear Logs
          </button>
        </div>
        <div style={logContainerStyle}>
          {logs.length === 0 ? (
            <div style={emptyLogsStyle}>
              No logs yet. Try testing some functions!
            </div>
          ) : (
            logs.map((log, index) => (
              <div key={index} style={logEntryStyle}>
                {log}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// Styles using professional gray/white/black color scheme
const containerStyle = {
  padding: "24px",
  fontFamily: "system-ui, -apple-system, sans-serif",
  maxWidth: "1200px",
  margin: "0 auto",
  backgroundColor: "#ffffff",
  color: "#09090b",
};

const titleStyle = {
  fontSize: "32px",
  fontWeight: "600",
  color: "#09090b",
  margin: "0 0 8px 0",
};

const subtitleStyle = {
  fontSize: "16px",
  color: "#71717a",
  margin: "0 0 32px 0",
};

const sectionStyle = {
  marginBottom: "32px",
};

const sectionTitleStyle = {
  fontSize: "20px",
  fontWeight: "600",
  color: "#09090b",
  margin: "0 0 16px 0",
};

const subSectionStyle = {
  borderLeft: "3px solid #e4e4e7",
  paddingLeft: "16px",
};

const subSectionTitleStyle = {
  fontSize: "16px",
  fontWeight: "600",
  color: "#52525b",
  margin: "0 0 12px 0",
};

const buttonGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "12px",
};

const baseButtonStyle = {
  padding: "12px 16px",
  border: "1px solid",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "14px",
  fontWeight: "500",
  transition: "all 0.2s",
  outline: "none",
};

const primaryButtonStyle = {
  ...baseButtonStyle,
  backgroundColor: "#09090b",
  borderColor: "#09090b",
  color: "#fafafa",
};

const secondaryButtonStyle = {
  ...baseButtonStyle,
  backgroundColor: "#ffffff",
  borderColor: "#e4e4e7",
  color: "#09090b",
};

const destructiveButtonStyle = {
  ...baseButtonStyle,
  backgroundColor: "#ef4444",
  borderColor: "#ef4444",
  color: "#ffffff",
};

const applyButtonStyle = {
  ...baseButtonStyle,
  backgroundColor: "#3b82f6",
  borderColor: "#3b82f6",
  color: "#ffffff",
  minWidth: "200px",
};

const helpTextStyle = {
  fontSize: "14px",
  color: "#71717a",
  margin: "0 0 16px 0",
};

const configRowStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  marginBottom: "16px",
  flexWrap: "wrap" as const,
};

const labelStyle = {
  fontSize: "14px",
  fontWeight: "500",
  color: "#09090b",
  minWidth: "120px",
};

const selectStyle = {
  padding: "8px 12px",
  fontSize: "14px",
  borderRadius: "6px",
  border: "1px solid #e4e4e7",
  backgroundColor: "#ffffff",
  color: "#09090b",
  minWidth: "200px",
  outline: "none",
};

const colorInputStyle = {
  width: "40px",
  height: "36px",
  border: "1px solid #e4e4e7",
  borderRadius: "6px",
  cursor: "pointer",
  outline: "none",
};

const inputStyle = {
  padding: "8px 12px",
  fontSize: "14px",
  borderRadius: "6px",
  border: "1px solid #e4e4e7",
  backgroundColor: "#ffffff",
  color: "#09090b",
  minWidth: "300px",
  outline: "none",
};

const logHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "16px",
};

const logContainerStyle = {
  maxHeight: "300px",
  overflow: "auto",
  backgroundColor: "#f8fafc",
  padding: "16px",
  borderRadius: "6px",
  border: "1px solid #e2e8f0",
  fontFamily: "ui-monospace, monospace",
  fontSize: "13px",
};

const emptyLogsStyle = {
  color: "#71717a",
  fontStyle: "italic",
};

const logEntryStyle = {
  marginBottom: "4px",
  color: "#475569",
};

export default App;
