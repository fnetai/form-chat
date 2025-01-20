import React from 'react';

import Layout from "@fnet/react-layout-asya";
import ChatUI from './chatui';

export default ({ chat, ...props } = {}) => {
  return (
    <Layout {...props} contentFlexGrow={1} contentOverflow="hidden" >
      <ChatUI {...chat} />
    </Layout>
  );
}