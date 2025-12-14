// @ts-ignore: Deno import for Supabase Edge Functions
import { serve } from "https://deno.land/std@0.208.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { title, description, severity } = await req.json()

    // Twilio credentials from environment variables
    const accountSid = Deno.env.get('TWILIO_ACCOUNT_SID')
    const authToken = Deno.env.get('TWILIO_AUTH_TOKEN')
    const fromNumber = Deno.env.get('TWILIO_WHATSAPP_FROM') // e.g., 'whatsapp:+14155238886'
    const toNumber = Deno.env.get('TWILIO_WHATSAPP_TO') // e.g., 'whatsapp:+1234567890'

    console.log('Environment check:', {
      hasAccountSid: !!accountSid,
      hasAuthToken: !!authToken,
      hasFromNumber: !!fromNumber,
      hasToNumber: !!toNumber,
      fromNumber: fromNumber ? fromNumber.substring(0, 15) + '...' : 'missing',
      toNumber: toNumber ? toNumber.substring(0, 15) + '...' : 'missing'
    })

    if (!accountSid || !authToken || !fromNumber || !toNumber) {
      const missing = []
      if (!accountSid) missing.push('TWILIO_ACCOUNT_SID')
      if (!authToken) missing.push('TWILIO_AUTH_TOKEN')
      if (!fromNumber) missing.push('TWILIO_WHATSAPP_FROM')
      if (!toNumber) missing.push('TWILIO_WHATSAPP_TO')
      throw new Error(`Missing Twilio configuration: ${missing.join(', ')}`)
    }

    // Validate input
    if (!title || !description || !severity) {
      throw new Error('Missing required fields: title, description, severity')
    }

    // Format the message with cute emojis
    const severityEmojis = {
      mild: '😿',
      moderate: '😾',
      severe: '🙀'
    }

    const validSeverity = severityEmojis[severity as keyof typeof severityEmojis]
    if (!validSeverity) {
      throw new Error(`Invalid severity level: ${severity}. Must be mild, moderate, or severe`)
    }

    const message = `🐱 *Kitty Grievance Alert* 💕

${validSeverity} *${title}*

📝 *Details:*
${description}

💖 *Severity:* ${severity.charAt(0).toUpperCase() + severity.slice(1)}

⏰ *Time:* ${new Date().toLocaleString()}

Remember to give extra cuddles! 🤗✨`

    // Send WhatsApp message via Twilio
    const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`

    const formData = new URLSearchParams()
    formData.append('From', fromNumber)
    formData.append('To', toNumber)
    formData.append('Body', message)

    const response = await fetch(twilioUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${btoa(`${accountSid}:${authToken}`)}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('Twilio API Error:', {
        status: response.status,
        statusText: response.statusText,
        error: error
      })
      throw new Error(`Twilio API error (${response.status}): ${error}`)
    }

    const result = await response.json()

    return new Response(
      JSON.stringify({ success: true, messageId: result.sid }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    )

  } catch (error) {
    console.error('Error sending WhatsApp message:', error)

    return new Response(
      JSON.stringify({
        error: error.message,
        success: false
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    )
  }
})