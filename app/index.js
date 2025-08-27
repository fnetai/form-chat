import React, { useState } from "react";

import Form from '../src';

export default function App() {
  const [debugMode, setDebugMode] = useState(false);

  // Toggle debug mode with keyboard shortcut (Ctrl+Shift+D)
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        setDebugMode(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Form
      // title="Deploy Wizard"
      // description="Please provide the details for deploying your app."
      // progress={true}
      // controls={[
      //   { title: "Next" },
      //   { title: "Back" },
      //   { title: "..." },
      // ]}

      chat={{
        api: "http://localhost:8080/api/chat3",
        // Enable debug mode to show thinking content toggle
        // debug: debugMode,
        streamProtocol: "text",
        initialMessages: [
          // { role: "user", content: "Hello" },
          // { role: "assistant", content: "Hi there! How can I help you today?" },
          // { role: "user", content: "Can you explain how you solve problems?" },
          // { role: "assistant", content: "<think>\nWhen solving problems, I typically follow these steps:\n1. Understand the problem\n2. Break it down into smaller parts\n3. Analyze each part\n4. Develop a solution\n5. Test and refine\n</think>\nWhen I solve problems, I follow a structured approach. First, I make sure I understand what's being asked. Then I break the problem into manageable parts, analyze each component, and develop a comprehensive solution. Finally, I review my answer to ensure it's accurate and complete." },
          // { role: "user", content: "Tell me about chain of thought reasoning" },
          // { role: "assistant", content: "<think>\nChain of thought reasoning is a technique used in AI systems where the model explicitly shows its reasoning process step by step before arriving at a conclusion. This helps in:\n\n1. Transparency - Users can see how the AI reached its conclusion\n2. Debugging - Developers can identify where reasoning went wrong\n3. Improved accuracy - The model can catch its own errors by reviewing its reasoning\n\nIt's similar to how humans might talk through a problem out loud.\n</think>\n\nChain of thought reasoning is a powerful technique in AI where the system works through problems step-by-step, similar to human reasoning. It involves breaking down complex problems into smaller, more manageable parts and solving them sequentially.\n\nThis approach has several benefits:\n- It improves transparency, as you can see the AI's reasoning process\n- It often leads to more accurate results, especially for complex problems\n- It helps the AI catch and correct its own mistakes\n\nIn practical terms, it's like showing your work in a math problem rather than just giving the final answer." },
          // { role: "user", content: "How does this help users?" },
          // { role: "assistant", content: "Sure! What is it?" },
          // { role: "user", content: "How do I deploy my app?" },
          // { role: "assistant", content: "You can deploy your app by following the steps below" },
          // { role: "assistant", content: "Step 1: Create a new app" },
          // { role: "assistant", content: "Step 2: Deploy the app" },
          // { role: "assistant", content: "Step 3: Configure the app" },
          // { role: "assistant", content: "Step 4: Test the app" },
          // { role: "assistant", content: "Step 5: Deploy the app" },
          // { role: "user", content: "Thank you" },
          // { role: "assistant", content: "You're welcome!" }
        ]
      }}
    />
  );
}