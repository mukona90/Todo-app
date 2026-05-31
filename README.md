# Focus Board Todo App

A full-stack cross-platform todo app built with React Native, Expo Router, TypeScript, and Convex. The app includes real-time task management, progress tracking, theme preferences, and a custom mobile UI designed around a focus board experience.

## Features

- Create, edit, complete, and delete todos
- Clear all todos from the settings screen
- Real-time data updates powered by Convex
- Progress stats for total, completed, and active tasks
- Light and dark mode with persistent AsyncStorage preferences
- Custom themed UI with gradients, reusable components, and floating tab navigation
- File-based routing with Expo Router

## Tech Stack

- React Native
- Expo
- Expo Router
- TypeScript
- Convex
- AsyncStorage
- Expo Linear Gradient
- Ionicons

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env.local` file and add your Convex URL:

```bash
EXPO_PUBLIC_CONVEX_URL=your_convex_url_here
CONVEX_DEPLOYMENT=your_convex_deployment_here
```

Start the development server:

```bash
npm run start
```

Run on web:

```bash
npm run web
```

Run on Android:

```bash
npm run android
```

Run on iOS:

```bash
npm run ios
```

## Project Structure

```text
app/                  Expo Router screens and layouts
components/           Reusable UI components
assets/styles/        Theme-aware style definitions
convex/               Convex schema and server functions
app/hooks/            Shared React hooks
```

## Available Scripts

```bash
npm run start
npm run web
npm run android
npm run ios
npm run lint
```

## Resume Summary

Built a full-stack cross-platform Todo app using React Native, Expo Router, TypeScript, and Convex. Features include real-time task CRUD, progress tracking, dark mode, persistent preferences, and a custom responsive mobile UI.
