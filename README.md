# Calorie Tracker PWA

A complete mobile-first calorie tracking Progressive Web App built with Next.js 14 (App Router) and Supabase.

## Features

- 🔐 **User Authentication** - Secure signup/login with Supabase Auth
- 👤 **User Profile** - Track age, weight, height, gender, goals, and activity level
- 🧮 **Automatic Calculations** - BMR and TDEE calculated automatically
- 🎯 **Daily Targets** - Calorie targets based on goals (lose/maintain/gain)
- 🍽️ **Meal Tracking** - Add meals with calories and optional protein tracking
- 💪 **Workout Tracking** - Log workouts with duration and calories burned
- 📊 **Dashboard** - Clean mobile UI showing progress, remaining calories, and stats
- 🤖 **AI Suggestions** - Get personalized meal suggestions based on remaining calories
- 📱 **PWA Ready** - Installable on mobile devices with offline support

## Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL + Auth)
- **Icons**: Lucide React
- **PWA**: Service Worker + Manifest

## Project Structure

```
calorie-tracker-pwa/
├── app/
│   ├── api/                 # API routes
│   │   └── ai-suggestion/  # AI meal suggestions
│   ├── auth/               # Authentication page
│   ├── dashboard/          # Main dashboard
│   ├── meals/              # Meal tracking
│   ├── profile/            # User profile
│   ├── workouts/           # Workout tracking
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Root layout
├── lib/
│   ├── calculations.ts     # BMR/TDEE calculations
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
git clone <your-repo-url>
cd calorie-tracker-pwa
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
- Stores profile information (age, weight, height, gender, goals, activity level)
- Automatically created when a user signs up

### Meals
- Tracks daily meals with calories and optional protein
- Linked to user_id and date

### Workouts
- Records workouts with type, duration, and calories burned
- Linked to user_id and date

## How It Works

### Authentication Flow
1. Users sign up/login via email/password
2. Supabase handles authentication securely
3. User profiles are automatically created

### Calorie Calculations
1. **BMR** (Basal Metabolic Rate) calculated using Mifflin-St Jeor equation
2. **TDEE** (Total Daily Energy Expenditure) = BMR × Activity Multiplier
3. **Daily Target** adjusted based on goal:
   - Lose: TDEE - 500 calories
   - Maintain: TDEE
   - Gain: TDEE + 500 calories

### Daily Tracking
- Meals and workouts are tracked per day
- Dashboard shows real-time progress
- Progress bar indicates daily target completion

### AI Suggestions
- Rule-based system suggests balanced meals
- Calculates macronutrient distribution
- Can be enhanced with real AI APIs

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
Replace the rule-based AI in `app/api/ai-suggestion/route.ts` with:
- OpenAI API
- Google AI
- Hugging Face models
- Any other AI service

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

- [ ] Barcode scanning for food items
- [ ] Recipe database integration
- [ ] Social features and sharing
- [ ] Advanced analytics and reports
- [ ] Water tracking
- [ ] Sleep tracking integration
- [ ] Wearable device integration
