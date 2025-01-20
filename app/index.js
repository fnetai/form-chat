import React from "react";

import Form from '../src';

export default function App() {
  return (
    <Form
      // title="Deploy Wizard"
      // progress={true}
      // description="Please provide the details for deploying your app."
      // controls={[
      //   { title: "Next" },
      //   { title: "Back" },
      //   { title: "..." },
      // ]}

      chat={{
        api: "http://localhost:8080/api/chat3",
        initialMessages: [
          { role: "user", content: "Hello" },
          { role: "assistant", content: "Hi there! How can I help you today?" },
          { role: "user", content: "I need help with deploying my app" },
          { role: "assistant", content: "Sure! I can help you with that" },
          { role: "assistant", content: "Can you please provide me with the details?" },
          { role: "user", content: "Sure! Here are the details" },
          { role: "assistant", content: "Great! Let me help you with that" },
          { role: "assistant", content: "I have deployed your app successfully" },
          { role: "user", content: "Thank you" },
          { role: "assistant", content: "You're welcome!" },
          { role: "user", content: "I have another question" },
          { role: "assistant", content: "Sure! What is it?" },
          { role: "user", content: "How do I deploy my app?" },
          { role: "assistant", content: "You can deploy your app by following the steps below" },
          { role: "assistant", content: "Step 1: Create a new app" },
          { role: "assistant", content: "Step 2: Deploy the app" },
          { role: "assistant", content: "Step 3: Configure the app" },
          { role: "assistant", content: "Step 4: Test the app" },
          { role: "assistant", content: "Step 5: Deploy the app" },
          { role: "user", content: "Thank you" },
          { role: "assistant", content: "You're welcome!" }
        ]
      }}
    />
  );
}