# n8n Webhook Setup for Aura Parfums Chatbot

This guide will help you set up the n8n webhook integration for the Aura Parfums chatbot.

## Prerequisites

- n8n instance running (self-hosted or cloud)
- Basic knowledge of n8n workflows

## Setup Instructions

### 1. Create n8n Webhook

1. **Open your n8n instance**
2. **Create a new workflow**
3. **Add a Webhook node** as the trigger
4. **Configure the webhook:**
   - Method: `POST`
   - Path: `/aura-chatbot` (or your preferred path)
   - Authentication: Optional (Bearer token if needed)

### 2. Configure the Webhook Node

```json
{
  "webhookId": "aura-chatbot",
  "httpMethod": "POST",
  "path": "aura-chatbot",
  "responseMode": "responseNode"
}
```

### 3. Build Your Workflow

Here's a basic workflow structure:

```
Webhook → Process Message → AI/Logic → Format Response → Respond to Webhook
```

#### Example Workflow Nodes:

1. **Webhook Node** (Trigger)
2. **Set Node** (Extract message data)
3. **AI Node** (Optional - for intelligent responses)
4. **Switch Node** (Route based on message content)
5. **Respond to Webhook Node** (Send response back)

### 4. Configure Response Format

The webhook expects a response in this format:

```json
{
  "response": "Your bot response message here",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "sessionId": "aura-chat-1234567890"
}
```

### 5. Update Configuration

1. **Open `src/config/n8n.ts`**
2. **Replace the webhook URL:**

```typescript
export const N8N_CONFIG = {
  WEBHOOK_URL: 'https://your-n8n-instance.com/webhook/aura-chatbot',
  // ... other config
};
```

3. **Optional: Add API key for authentication:**

```typescript
export const N8N_CONFIG = {
  WEBHOOK_URL: 'https://your-n8n-instance.com/webhook/aura-chatbot',
  API_KEY: 'your-api-key-here',
  // ... other config
};
```

### 6. Environment Variables (Optional)

Create a `.env` file in your project root:

```env
REACT_APP_N8N_API_KEY=your-api-key-here
REACT_APP_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/aura-chatbot
```

## Example n8n Workflow

### Basic Response Workflow

```javascript
// Webhook receives this data:
{
  "message": "I'm looking for a men's fragrance",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "sessionId": "aura-chat-1234567890",
  "userId": "user-abc123",
  "source": "aura-parfums-website"
}

// Process the message
const message = $input.first().json.message.toLowerCase();

// Simple logic for responses
let response = "";
if (message.includes('men') || message.includes('male')) {
  response = "Exquisite choice! I'd recommend exploring our Midnight Noir collection. It features sophisticated notes of bergamot, black pepper, and patchouli that would complement your style perfectly. 🌙";
} else if (message.includes('women') || message.includes('female')) {
  response = "Magnificent taste! Our Rose Velvet collection offers elegant rose bouquets with hints of vanilla and musk. It's perfect for those who appreciate timeless beauty. 🌹";
} else {
  response = "Thank you for your message! I'd be happy to help you find the perfect fragrance. Could you tell me more about your preferences?";
}

// Return response
return {
  response: response,
  timestamp: new Date().toISOString(),
  sessionId: $input.first().json.sessionId
};
```

### Advanced Workflow with AI

1. **Webhook Node** → Receives message
2. **Set Node** → Extract and format data
3. **AI Node** → Generate intelligent response (using OpenAI, Claude, etc.)
4. **Code Node** → Format response
5. **Respond to Webhook Node** → Send back to frontend

## Testing

1. **Deploy your n8n workflow**
2. **Copy the webhook URL**
3. **Update the configuration in `src/config/n8n.ts`**
4. **Test the chatbot in your application**

## Error Handling

The chatbot includes fallback responses if the n8n webhook fails:

- Network errors
- Timeout errors
- Invalid responses
- Authentication errors

## Security Considerations

1. **Use HTTPS** for your n8n webhook
2. **Implement authentication** if needed
3. **Validate input** in your n8n workflow
4. **Rate limiting** to prevent abuse
5. **Logging** for monitoring and debugging

## Troubleshooting

### Common Issues:

1. **CORS Errors**: Ensure your n8n instance allows requests from your domain
2. **Timeout Errors**: Increase timeout in configuration if needed
3. **Authentication Errors**: Check API key configuration
4. **Invalid Response Format**: Ensure n8n returns the expected JSON structure

### Debug Steps:

1. Check browser console for errors
2. Verify webhook URL is correct
3. Test webhook directly with tools like Postman
4. Check n8n workflow execution logs
5. Verify response format matches expected structure

## Support

For issues with:
- **n8n setup**: Check n8n documentation
- **Frontend integration**: Check browser console and network tab
- **Configuration**: Verify webhook URL and authentication settings
