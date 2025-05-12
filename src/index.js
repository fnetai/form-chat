import React from 'react';

// import Layout from "@fnet/react-layout-asya";
import ChatUI from './chatui';
import './styles.css';

export default ({ chat, ...props } = {}) => {
  return (
    <div className="fnet-form-chat-style-root">
      {/* <Layout {...props} contentFlexGrow={1} contentOverflow="hidden" > */}
        <ChatUI {...chat} />
      {/* </Layout> */}
    </div>
  );
}