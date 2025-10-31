# VoiceFlow AI Project

## Project Overview

VoiceFlow AI is an intelligent voice assistant that combines natural language processing with text-to-speech synthesis. The application uses Google Gemini for AI-powered responses and supports multiple languages with natural pronunciation.

## How can I edit this code?

There are several ways of editing your application.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## API Keys and Configuration

This project requires API keys for full functionality:

1. **Supabase Keys**: Already configured in the `.env` file
2. **Google Gemini API Key**: Required for AI responses

To set up the Gemini API key:

1. Get your Gemini API key from [Google AI Studio](https://aistudio.google.com/)
2. Add it to your `.env` file:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

For production deployment, you'll also need to set the `GEMINI_API_KEY` in your Supabase function environment variables:

1. Go to your Supabase project dashboard
2. Navigate to Settings > Functions > Environment Variables
3. Add a new variable named `GEMINI_API_KEY` with your actual API key

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

You can deploy this project to various hosting platforms like Vercel, Netlify, or GitHub Pages.

## Deployment Options

This project can be deployed to popular hosting platforms:

- Vercel
- Netlify
- GitHub Pages
- Any static site hosting service
