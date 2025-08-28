# 🚀 Create Restaurant QR Platform - Step by Step

## 🎯 Complete Setup Guide (30 minutes)

### Step 1: Create Next.js Project (5 minutes)

```bash
# Create the project with all recommended options
npx create-next-app@latest restaurant-qr-platform \
  --typescript \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

# Navigate to project directory
cd restaurant-qr-platform
```

**What this creates:**
- ✅ Next.js 14 with App Router
- ✅ TypeScript configuration
- ✅ ESLint for code quality
- ✅ Src directory structure
- ✅ Import aliases (@/components, @/lib, etc.)

### Step 2: Install Essential Dependencies (3 minutes)

```bash
# Core dependencies for our platform
npm install @supabase/supabase-js @supabase/ssr zod react-hook-form @hookform/resolvers lucide-react class-variance-authority clsx tailwind-merge

# Payment processing
npm install stripe @stripe/stripe-js

# UI components and utilities
npm install @radix-ui/react-dropdown-menu @radix-ui/react-dialog @radix-ui/react-toast

# Internationalization
npm install react-i18next i18next i18next-browser-languagedetector

# QR Code generation
npm install qrcode @types/qrcode

# Development dependencies
npm install -D @types/node
```

### Step 3: Initialize Shadcn/ui (2 minutes)

```bash
# Initialize shadcn/ui
npx shadcn-ui@latest init

# When prompted, choose:
# ✅ TypeScript: Yes
# ✅ Style: Default
# ✅ Color: Slate
# ✅ CSS variables: Yes
# ✅ Import alias: @/components/ui

# Install essential components
npx shadcn-ui@latest add button input card form label textarea select dropdown-menu dialog toast
```

### Step 4: Set Up Supabase (5 minutes)

```bash
# Install Supabase CLI (if not already installed)
npm install -g @supabase/cli

# Initialize Supabase in your project
npx supabase init

# Login to Supabase (this will open browser)
npx supabase login

# Link to your Supabase project (create one at supabase.com first)
npx supabase link --project-ref YOUR_PROJECT_REF
```

### Step 5: Create Environment Variables (2 minutes)

Create `.env.local` file:
```bash
touch .env.local
```

Add this content to `.env.local`:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Supabase Service Role (for admin operations)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Stripe Configuration (use test keys initially)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Application Configuration
NEXTAUTH_SECRET=your-random-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# App Settings
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 6: Create Initial Project Structure (5 minutes)

```bash
# Create essential directories
mkdir -p src/lib/supabase
mkdir -p src/lib/auth
mkdir -p src/lib/validations
mkdir -p src/components/dashboard
mkdir -p src/components/menu
mkdir -p src/components/auth
mkdir -p src/hooks
mkdir -p src/types
mkdir -p locales
mkdir -p supabase/migrations

# Create initial files
touch src/lib/supabase/client.ts
touch src/lib/supabase/server.ts
touch src/lib/utils.ts
touch src/lib/constants.ts
touch src/types/database.ts
touch src/types/index.ts
```

### Step 7: Create Basic Configuration Files (5 minutes)

Create `src/lib/utils.ts`:
```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

Create `src/lib/constants.ts`:
```typescript
export const APP_CONFIG = {
  name: "Restaurant QR Platform",
  description: "Complete restaurant management solution",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  version: "1.0.0"
}

export const ROLES = {
  OWNER: "owner",
  MANAGER: "manager", 
  STAFF: "staff",
  KITCHEN: "kitchen"
} as const

export const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  PREPARING: "preparing", 
  READY: "ready",
  DELIVERED: "delivered",
  CANCELLED: "cancelled"
} as const
```

Create `src/lib/supabase/client.ts`:
```typescript
import { createBrowserClient } from '@supabase/ssr'

export const createClient = () =>
  createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
```

### Step 8: Test Your Setup (3 minutes)

```bash
# Start the development server
npm run dev

# Open browser and navigate to http://localhost:3000
# You should see the default Next.js page
```

### Step 9: Create Initial Git Commit (2 minutes)

```bash
# Initialize git (if not done already)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial project setup: Next.js + Supabase + Shadcn/ui"

# Add remote repository (replace with your GitHub repo URL)
git remote add origin https://github.com/yourusername/restaurant-qr-platform.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🎯 Verification Checklist

After completing setup, verify everything works:

- [ ] ✅ Project runs with `npm run dev`
- [ ] ✅ No TypeScript errors
- [ ] ✅ Tailwind CSS working (check with a colored div)
- [ ] ✅ Shadcn components can be imported
- [ ] ✅ Environment variables loaded
- [ ] ✅ Git repository connected to GitHub
- [ ] ✅ File structure matches plan

---

## 🚨 Troubleshooting

### Common Issues:

**1. "Module not found" errors:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**2. TypeScript errors:**
```bash
# Check TypeScript configuration
npm run type-check
```

**3. Supabase connection issues:**
```bash
# Verify environment variables are set correctly
npx supabase status
```

**4. Port 3000 already in use:**
```bash
# Use different port
npm run dev -- -p 3001
```

---

## 🎪 What You'll Have After Setup

### ✨ Ready-to-Develop Project:
- **Modern Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for rapid styling
- **Supabase** ready for database operations
- **Shadcn/ui** components ready to use
- **Professional project structure**

### 🚀 Next Development Steps:
1. **Create authentication pages** (login/register)
2. **Set up database schema** in Supabase
3. **Build restaurant dashboard** layout
4. **Implement menu builder** interface

---

## ⚡ Quick Commands Reference

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run lint            # Run linter

# Supabase
npx supabase start      # Start local Supabase
npx supabase stop       # Stop local Supabase
npx supabase status     # Check status

# Shadcn/ui
npx shadcn-ui add [component-name]  # Add new UI components

# Git
git add .               # Stage changes
git commit -m "message" # Commit with message
git push                # Push to GitHub
```

---

🎉 **You're all set!** This gives you a production-ready foundation to start building your Restaurant QR Platform immediately!