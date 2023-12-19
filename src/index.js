import React from 'react';

import '@chatscope/chat-ui-kit-styles/dist/default/styles.min.css';
import { MainContainer, ChatContainer, MessageList, Message, MessageInput } from '@chatscope/chat-ui-kit-react';

export default () => {
  return (
    <div style={{ position: "relative", height: "100%" }}>
      <MainContainer>
        <ChatContainer>
          <MessageList>
            <Message model={{
              message: "Hi there 🙋‍♂️",
              sentTime: "just now",
              direction: "incoming",
              sender: "Joe"
            }} />
            <Message model={{
              message: "Hello my friend",
              sentTime: "just now",
              direction: "outgoing",
              sender: "Me"
            }} />
          </MessageList>
          <MessageInput placeholder="Type message here" />
        </ChatContainer>
      </MainContainer>
    </div>
  )
}