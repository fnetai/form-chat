/**
 * Message processor utility for handling chain of thought patterns in AI messages
 */

/**
 * Detects and extracts thinking content from a message
 * @param {string} content - The message content to process
 * @param {Object} options - Processing options
 * @param {RegExp} options.thinkingPattern - The regex pattern to match thinking content
 * @returns {Object} Object containing processed content and thinking information
 */
export const processMessage = (content, options = {}) => {
  // Default thinking pattern: <think>...</think>
  const thinkingPattern = options.thinkingPattern || /<think>([\s\S]*?)<\/think>/g;
  const showThinkingContent = options.showThinkingContent || false;

  if (!content) {
    return {
      processedContent: content,
      hasThinking: false,
      thinkingContent: null,
      originalContent: content
    };
  }

  // If showThinkingContent is true, return the original content
  if (showThinkingContent) {
    return {
      processedContent: content,
      hasThinking: thinkingPattern.test(content),
      thinkingContent: content,
      originalContent: content
    };
  }

  // Check if the message contains thinking content
  const hasThinking = thinkingPattern.test(content);

  // Reset the regex lastIndex to start from the beginning again
  thinkingPattern.lastIndex = 0;

  if (!hasThinking) {
    return {
      processedContent: content,
      hasThinking: false,
      thinkingContent: null,
      originalContent: content
    };
  }

  // Extract thinking content
  let match;
  let thinkingContent = [];
  let lastIndex = 0;
  let processedContent = '';

  // Reset the regex lastIndex again
  thinkingPattern.lastIndex = 0;

  while ((match = thinkingPattern.exec(content)) !== null) {
    // Add content before the thinking block
    processedContent += content.substring(lastIndex, match.index);

    // Store the thinking content
    thinkingContent.push(match[1]);

    // Update the last index to after the thinking block
    lastIndex = match.index + match[0].length;
  }

  // Add any remaining content after the last thinking block
  processedContent += content.substring(lastIndex);

  // Trim the processed content
  processedContent = processedContent.trim();

  return {
    processedContent,
    hasThinking: true,
    thinkingContent: thinkingContent.join('\n\n'),
    originalContent: content
  };
};

/**
 * Detects if a message is currently in a thinking state (has an unclosed <think> tag)
 * @param {string} content - The message content to check
 * @returns {boolean} True if the message is in a thinking state
 */
export const isThinking = (content) => {
  if (!content) return false;

  // Count opening and closing think tags
  const openingTags = (content.match(/<think>/g) || []).length;
  const closingTags = (content.match(/<\/think>/g) || []).length;

  // If there are more opening tags than closing tags, the message is in a thinking state
  return openingTags > closingTags;
};

/**
 * Processes a streaming message that may contain partial thinking content
 * @param {string} content - The current message content
 * @param {Object} options - Processing options
 * @returns {Object} Object containing processed content and thinking state
 */
export const processStreamingMessage = (content, options = {}) => {
  const thinking = isThinking(content);
  const showThinkingContent = options.showThinkingContent || false;

  // If showThinkingContent is true, return the original content with thinking state
  if (showThinkingContent) {
    return {
      processedContent: content,
      hasThinking: content.includes('<think>'),
      thinkingContent: content,
      originalContent: content,
      thinking: thinking
    };
  }

  // If the message is in a thinking state, don't show the thinking content
  if (thinking) {
    // Find the last complete thinking block if any
    const lastCompleteThinkingMatch = content.lastIndexOf('</think>');

    if (lastCompleteThinkingMatch !== -1) {
      // Process the content up to the last complete thinking block
      const completeContent = content.substring(0, lastCompleteThinkingMatch + 8); // +8 for '</think>'
      const result = processMessage(completeContent, options);

      // Check if there's more content after the last complete thinking block
      const remainingContent = content.substring(lastCompleteThinkingMatch + 8);
      const openingTagIndex = remainingContent.indexOf('<think>');

      if (openingTagIndex !== -1) {
        // There's another thinking block starting, don't show it
        return {
          ...result,
          thinking: true
        };
      } else {
        // There's normal content after the last thinking block
        return {
          processedContent: result.processedContent + remainingContent,
          hasThinking: true,
          thinkingContent: result.thinkingContent,
          originalContent: content,
          thinking: true
        };
      }
    } else {
      // No complete thinking blocks yet, check if we're inside a thinking block
      const openingTagIndex = content.indexOf('<think>');

      if (openingTagIndex !== -1) {
        // We're inside a thinking block, only show content before it
        return {
          processedContent: content.substring(0, openingTagIndex).trim(),
          hasThinking: true,
          thinkingContent: null,
          originalContent: content,
          thinking: true
        };
      }
    }
  }

  // If not in a thinking state, process normally
  const result = processMessage(content, options);
  return {
    ...result,
    thinking: false
  };
};
