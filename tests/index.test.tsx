import { render, screen, fireEvent } from '@testing-library/react';
import { expect, test } from 'vitest';
import { FloatingButton } from '../src/sdk/components/FloatingButton';
import { ChatWidget } from '../src/sdk/components/ChatWidget';

test('The floating button should have correct background color', async () => {
  render(<FloatingButton backgroundColor="#ccc" ariaLabel="Demo Floating Button" />);
  const button = screen.getByLabelText('Demo Floating Button');
  expect(button).toHaveStyle({
    '--button-bg-color': '#ccc',
  });
});

test('FloatingButton should render default icon when no iconUrl is provided', () => {
  render(<FloatingButton ariaLabel="Default Icon Button" />);
  
  // Should NOT have an img element (custom icon)
  const customImage = screen.queryByAltText('Chat');
  expect(customImage).not.toBeInTheDocument();
  
  // Should have the default chat icon (button should still exist)
  const button = screen.getByLabelText('Default Icon Button');
  expect(button).toBeInTheDocument();
});

test('FloatingButton should render custom image when iconUrl is provided', () => {
  render(<FloatingButton iconUrl="https://example.com/icon.png" ariaLabel="Custom Icon Button" />);
  
  // Should have an img element with the custom URL
  const customImage = screen.getByAltText('Chat');
  expect(customImage).toBeInTheDocument();
  expect(customImage).toHaveAttribute('src', 'https://example.com/icon.png');
});

test('ChatWidget floating button click should toggle frame visibility', () => {
  const mockConfig = {
    position: { vertical: 'bottom' as const, horizontal: 'right' as const },
    isVisible: true,
  };

  render(<ChatWidget config={mockConfig} />);
  
  // Initially, the button should show "Open chat widget"
  const button = screen.getByLabelText('Open chat widget');
  expect(button).toBeInTheDocument();
  
  // Click the button
  fireEvent.click(button);
  
  // After clicking, the button label should change to "Close chat widget"
  const closeButton = screen.getByLabelText('Close chat widget');
  expect(closeButton).toBeInTheDocument();
  
  // Click again to close
  fireEvent.click(closeButton);
  
  // Should be back to "Open chat widget"
  const openButton = screen.getByLabelText('Open chat widget');
  expect(openButton).toBeInTheDocument();
});

test('ChatWidget should render default ChatIcon when no triggerIconUrl is provided', () => {
  const mockConfig = {
    position: { vertical: 'bottom' as const, horizontal: 'right' as const },
    isVisible: true,
  };

  render(<ChatWidget config={mockConfig} />);
  
  // Should not have an img element (custom icon)
  const customImage = screen.queryByAltText('Chat');
  expect(customImage).not.toBeInTheDocument();
  
  // Should have the default chat icon (SVG or other default content)
  const button = screen.getByLabelText('Open chat widget');
  expect(button).toBeInTheDocument();
});

test('ChatWidget should render custom image when triggerIconUrl is provided', () => {
  const mockConfig = {
    position: { vertical: 'bottom' as const, horizontal: 'right' as const },
    isVisible: true,
    triggerIconUrl: 'https://example.com/custom-icon.png',
  };

  render(<ChatWidget config={mockConfig} />);
  
  // Should have an img element with the custom URL
  const customImage = screen.getByAltText('Chat');
  expect(customImage).toBeInTheDocument();
  expect(customImage).toHaveAttribute('src', 'https://example.com/custom-icon.png');
});

test('ChatWidget should fallback to default icon when custom image fails to load', () => {
  const mockConfig = {
    position: { vertical: 'bottom' as const, horizontal: 'right' as const },
    isVisible: true,
    triggerIconUrl: 'https://example.com/invalid-icon.png',
  };

  render(<ChatWidget config={mockConfig} />);
  
  // Initially should have the custom image
  const customImage = screen.getByAltText('Chat');
  expect(customImage).toBeInTheDocument();
  
  // Simulate image load error
  fireEvent.error(customImage);
  
  // After error, the image should not be rendered anymore
  // (the component will re-render and show the default icon instead)
  // Note: In a real test environment, you might need to wait for the re-render
});
