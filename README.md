# Kitty Grievances 🐱💕

A cute, pink cat-themed web application for submitting personal grievances with WhatsApp notifications. Built with React, Supabase, and Twilio - completely free to run!

## ✨ Features

- 🎨 Adorable pink cat-themed UI with smooth animations
- 📱 WhatsApp notifications via Twilio
- 🗄️ Free data storage with Supabase
- 🔒 Private and secure
- 📱 Mobile-responsive design
- 🎭 Playful animations and interactions

## 🚀 Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Supabase Setup

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Settings > API to get your credentials
4. Run the migration to create the database table:
   ```bash
   npx supabase db push
   ```

### 3. Twilio Setup

1. Sign up for a free Twilio account at [twilio.com](https://twilio.com)
2. Get your Account SID and Auth Token from the Console
3. Set up WhatsApp Sandbox:
   - Go to Console > Develop > Messaging > Try it out > Send a WhatsApp message
   - Follow the instructions to join your sandbox
   - Note your sandbox WhatsApp number (usually +1 415 523 8886)

### 4. Environment Variables

Create a `.env` file based on `.env.example`:

```bash
# Supabase
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Twilio (for Edge Function)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
TWILIO_WHATSAPP_TO=whatsapp:+your_phone_number
```

### 5. Deploy Edge Function

Deploy the Twilio integration function to Supabase:

```bash
npx supabase functions deploy send-whatsapp
```

Set the environment variables in Supabase:

```bash
npx supabase secrets set TWILIO_ACCOUNT_SID=your_account_sid
npx supabase secrets set TWILIO_AUTH_TOKEN=your_auth_token
npx supabase secrets set TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
npx supabase secrets set TWILIO_WHATSAPP_TO=whatsapp:+your_phone_number
```

### 6. Run the App

```bash
npm run dev
```

## 🎨 Customization

### Colors
The app uses a pink cat theme with these main colors:
- Primary Pink: `#ec4899`
- Light Pink: `#fce7f3`
- Cat Pink: `#ffb3d9`

### Animations
Built with Framer Motion for smooth, playful animations:
- Floating cats in background
- Bouncing elements
- Smooth form transitions
- Loading animations

### Cat Images
The app uses emoji cats (😸😿😾🙀) for simplicity, but you can replace them with custom cat GIFs or images by:
1. Adding images to the `public` folder
2. Updating the components to use `<img>` tags instead of emojis

## 📱 Free Hosting Options

- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop your build folder
- **GitHub Pages**: Use GitHub Actions for deployment

## 🔧 Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Notifications**: Twilio WhatsApp API
- **Icons**: Lucide React
- **Toasts**: React Hot Toast

## 💡 Usage Tips

1. **Severity Levels**: 
   - 😿 Mild: Minor annoyances
   - 😾 Moderate: Frustrating issues
   - 🙀 Severe: Major problems

2. **WhatsApp Format**: Messages include emojis, severity, timestamp, and a reminder for extra cuddles!

3. **Privacy**: All data stays in your Supabase instance - completely private

## 🐛 Troubleshooting

### WhatsApp Not Working
- Check Twilio sandbox setup
- Verify phone number format (+1234567890)
- Ensure you've joined the WhatsApp sandbox

### Database Errors
- Verify Supabase credentials
- Check if migration ran successfully
- Ensure RLS policies are set correctly

### Build Issues
- Clear node_modules and reinstall
- Check for missing environment variables
- Verify all dependencies are installed

## 🎯 Future Enhancements

- Admin dashboard to view all grievances
- Email notifications as backup
- Custom cat avatar selection
- Grievance categories
- Response/resolution tracking
- Dark mode with purple cat theme

## 💕 Made with Love

This app was designed to be a cute, private way to communicate concerns in a relationship. The cat theme and gentle animations create a non-confrontational, loving atmosphere for important conversations.

Remember: Communication is key in any relationship! 🗝️💕