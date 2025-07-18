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
