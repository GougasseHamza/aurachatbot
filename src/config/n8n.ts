// n8n Webhook Configuration
export const N8N_CONFIG = {
  // Replace this with your actual n8n webhook URL
  WEBHOOK_URL: 'https://a33e627bd17f.ngrok-free.app/webhook/c7cfd89b-450e-42b9-aad5-de3d973870a2',
  
  // Optional: Add authentication if needed
  API_KEY: '',
  
  // Request timeout in milliseconds
  TIMEOUT: 10000,
  
  // Retry configuration
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000,
};

// Helper function to send messages to n8n
export const sendToN8N = async (message: string, sessionId?: string) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // Add API key if configured
  if (N8N_CONFIG.API_KEY) {
    headers['Authorization'] = `Bearer ${N8N_CONFIG.API_KEY}`;
  }

  const payload = {
    message,
    timestamp: new Date().toISOString(),
    sessionId: sessionId || 'aura-chat-' + Date.now(),
    userId: 'user-' + Math.random().toString(36).substr(2, 9),
    source: 'aura-parfums-website',
    userAgent: navigator.userAgent,
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), N8N_CONFIG.TIMEOUT);

    console.log('Sending to n8n:', payload); // Debug log

    const response = await fetch(N8N_CONFIG.WEBHOOK_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    console.log('n8n response status:', response.status); // Debug log

    if (response.ok) {
      const data = await response.json();
      console.log('n8n response data:', data); // Debug log
      
      // Handle different response formats
      let botResponse = '';
      
      if (typeof data === 'string') {
        // Direct string response
        botResponse = data;
      } else if (data && typeof data === 'object') {
        // Object response - try different possible fields
        botResponse = data.response || data.message || data.text || data.content || data.answer || data.reply || '';
        
        // If still empty, try to find any string field
        if (!botResponse) {
          for (const [key, value] of Object.entries(data)) {
            if (typeof value === 'string' && value.trim()) {
              botResponse = value;
              break;
            }
          }
        }
      }
      
      // If we still don't have a response, use fallback
      if (!botResponse || botResponse.trim() === '') {
        botResponse = 'Thank you for your message. Our team will get back to you soon!';
      }
      
      console.log('Extracted bot response:', botResponse); // Debug log
      return botResponse;
    } else {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  } catch (error) {
    console.error('Error sending message to n8n:', error);
    throw error;
  }
};
