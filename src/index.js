import React from 'react';
import ChatUI from './chatui';
import './styles.css';

export default ({ chat } = {}) => {
  return (
    <div className="fnet-form-chat-style-root">
      <ChatUI {...chat} />
    </div>
  );
}