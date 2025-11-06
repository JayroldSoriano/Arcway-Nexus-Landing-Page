# Chatbot Webhook Setup

## Overview
The FloatingChatWidget component includes a webhook placeholder for integrating with your chatbot service.

## Environment Variable

Add the following to your `.env.local` file:

```env
NEXT_PUBLIC_CHATBOT_WEBHOOK_URL=https://your-webhook-url.com/api/chat
```

## Webhook Expected Format

The webhook should accept POST requests with the following JSON body:

```json
{
  "message": "User's message text",
  "conversation_id": "placeholder"
}
```

### Expected Response

The webhook should return a JSON response:

```json
{
  "response": "Bot's response message"
}
```

## Implementation Details

1. The component sends user messages to the webhook URL defined in `NEXT_PUBLIC_CHATBOT_WEBHOOK_URL`
2. If the webhook URL is not configured, the component will show a placeholder response
3. The component handles errors gracefully and shows appropriate error messages
4. **Conversation ID is automatically generated and tracked** - Each conversation session gets a unique ID that persists for the browser session

### Conversation ID Generation

The conversation ID is automatically generated using the following utilities from `src/utils/helpers.ts`:

- **`generateConversationId()`**: Generates a unique conversation ID in the format `conv_{timestamp}_{random}`
- **`getOrCreateConversationId()`**: Gets an existing conversation ID from session storage, or creates a new one if it doesn't exist
- **`resetConversationId()`**: Resets the conversation ID to start a new conversation

The conversation ID is:
- Generated when the component first mounts
- Stored in browser session storage (persists for the browser session)
- Automatically included in all webhook requests
- Logged for debugging purposes

**Example conversation ID format:**
```
conv_1703123456789_a1b2c3d4e5f6
```

## Future Enhancements

- ✅ ~~Add conversation ID generation and tracking~~ (Implemented)
- Implement message history persistence
- Add typing indicators
- Support for file uploads
- Rich message types (images, buttons, etc.)
- Add UI option to start a new conversation (reset conversation ID)

