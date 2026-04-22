# AI Debugger

An intelligent debugging assistant powered by AI, built with Next.js 14 (App Router) and modern web technologies.

## Features

- **AI-Powered Debugging** - Intelligent code analysis and error detection
- **Real-time Analysis** - Instant feedback on code issues and suggestions
- **Multi-language Support** - Debug JavaScript, TypeScript, Python, and more
- **Smart Suggestions** - AI-driven solutions for common programming problems
- **Interactive Dashboard** - Clean, modern interface for debugging workflows
- **PWA Ready** - Installable on desktop and mobile devices
- **Offline Support** - Core debugging features available without internet

## Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL + Auth)
- **Icons**: Lucide React
- **PWA**: Service Worker + Manifest

## Project Structure

```
ai-debugger/
├── app/
│   ├── api/                 # API routes
│   │   └── ai-analysis/     # AI code analysis endpoints
│   ├── auth/               # Authentication page
│   ├── dashboard/          # Main debugging dashboard
│   ├── editor/             # Code editor interface
│   ├── profile/            # User profile
│   ├── sessions/           # Debugging sessions
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Root layout
├── lib/
│   ├── ai-analyzer.ts      # AI code analysis logic
│   ├── supabase.ts         # Supabase client
│   └── utils.ts            # Utility functions
├── types/
│   └── index.ts            # TypeScript types
├── public/
│   ├── manifest.json       # PWA manifest
│   ├── sw.js               # Service worker
│   └── icons/              # PWA icons
├── supabase/
│   └── schema.sql          # Database schema
└── README.md
```

## Setup Instructions

### 1. Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier is sufficient)

### 2. Clone and Install

```bash
git clone https://github.com/yousse8f/AI-Debugger.git
cd AI-Debugger
npm install
```

### 3. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API and copy:
   - Project URL
   - Anon public key
3. Run the SQL schema in `supabase/schema.sql` in your Supabase SQL Editor

### 4. Environment Variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

(Optionally add an AI API key for enhanced suggestions):
```env
OPENAI_API_KEY=your_openai_api_key_for_ai_suggestions
```

### 5. PWA Icons

Add your app icons to the `public/` folder:
- `icon-192x192.png` (192x192 pixels)
- `icon-512x512.png` (512x512 pixels)

You can generate these from any image using online tools like [favicon.io](https://favicon.io/).

### 6. Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The app uses three main tables:

### Users
- Stores profile information and debugging preferences
- Automatically created when a user signs up

### Sessions
- Tracks debugging sessions with code snippets and analysis results
- Linked to user_id and timestamps

### Issues
- Records detected issues, suggestions, and resolutions
- Linked to session_id and code context

## How It Works

### Authentication Flow
1. Users sign up/login via email/password
2. Supabase handles authentication securely
3. User profiles are automatically created

### Code Analysis
1. **Syntax Analysis** - Detect syntax errors and style issues
2. **Logic Analysis** - Identify potential bugs and performance issues
3. **AI Suggestions** - Provide intelligent code improvements and fixes

### Debugging Sessions
- Code snippets are analyzed per session
- Dashboard shows real-time analysis results
- Progress bar indicates debugging completion

### AI Integration
- Advanced AI models for code understanding
- Context-aware suggestions and fixes
- Integration with multiple AI APIs (OpenAI, Google AI, etc.)

## PWA Features

- **Installable**: Works as a native app on mobile devices
- **Offline Support**: Caches essential pages for offline use
- **Responsive**: Optimized for mobile-first experience
- **Fast**: Service worker enables quick loading

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your Vercel account to GitHub
3. Import the project
4. Add environment variables in Vercel dashboard
5. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Digital Ocean
- AWS Amplify

## Customization

### Adding New Features
- Add new pages in the `app/` directory
- Extend the database schema in Supabase
- Update TypeScript types in `types/index.ts`

### Styling
- Modify `tailwind.config.js` for theme changes
- Update `app/globals.css` for global styles
- Components use Tailwind utility classes

### AI Integration
The AI analyzer in `app/api/ai-analysis/route.ts` supports:
- OpenAI API for advanced code analysis
- Google AI for intelligent debugging
- Hugging Face models for specialized tasks
- Custom AI service integration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues:

1. Check the setup instructions above
2. Verify your Supabase configuration
3. Ensure environment variables are set correctly
4. Check the browser console for errors

## Future Enhancements

- [ ] Multi-language debugging support
- [ ] Real-time collaborative debugging
- [ ] Advanced code visualization
- [ ] Integration with IDEs and editors
- [ ] Automated testing suggestions
- [ ] Performance profiling tools
- [ ] Code quality metrics
