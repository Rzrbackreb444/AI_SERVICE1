import { useState } from 'react';
import LiveChat from './LiveChat';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(true);

  const handleToggle = () => {
    if (isOpen) {
      setIsMinimized(!isMinimized);
    } else {
      setIsOpen(true);
      setIsMinimized(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(true);
  };

  if (!isOpen) {
    return (
      <LiveChat 
        isMinimized={true} 
        onToggleMinimize={handleToggle}
      />
    );
  }

  return (
    <LiveChat 
      isMinimized={isMinimized}
      onToggleMinimize={() => setIsMinimized(!isMinimized)}
      onClose={handleClose}
    />
  );
}