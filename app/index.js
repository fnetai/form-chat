import React from "react";

import Form from '../src';

export default function App() {
  return (
    <Form
      title="Deploy configuration"
      // progress={true}
      // description="Description is here"
      controls={[
        { title: "Next" },
        { title: "Back" },
        { title: "..." },
      ]}

      chat={{
        api: "http://localhost:8080/api/chat3",
      }}
    />
  );
}