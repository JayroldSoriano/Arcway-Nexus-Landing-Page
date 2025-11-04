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
4. Conversation ID is currently set to "placeholder" - you can implement conversation tracking as needed

## Future Enhancements

- Add conversation ID generation and tracking
- Implement message history persistence
- Add typing indicators
- Support for file uploads
- Rich message types (images, buttons, etc.)

