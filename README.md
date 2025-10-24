# Employee Dashboard

A modern, responsive Employee Dashboard built with React, TypeScript, and TailwindCSS.

## Features

### 🏠 Home/Dashboard Page
- **Enhanced Multiple View Modes**: Beautifully designed Card, Table, and List views with animations
- **Dual Data Sources**: Shows both API employees and locally added employees with visual distinction
- **External API Integration**: Fetches employee data from `https://jsonplaceholder.typicode.com/users`
- **Smart Employee Counter**: Shows total employees with API/local breakdown
- **Advanced Card Design**: Gradient avatars, badges, icons, and enhanced information display
- **Professional Table View**: Organized columns with employee details and status indicators
- **Interactive List View**: Horizontal layout with comprehensive employee information
- **Real-time Updates**: Automatically updates when new employees are added
- **Smooth Animations**: Fade-in, slide-in, and hover animations throughout
- **Visual Distinction**: Clear badges and indicators for API vs locally added employees
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Loading States**: Beautiful loading indicators while fetching data
- **Error Handling**: Graceful error handling with user-friendly messages

### 📝 Employee Form
- **Enhanced Form Design**: Modern glassmorphism design with backdrop blur effects
- **Complete Form Fields**: Name, Designation, Location, and Salary with icons and enhanced styling
- **Smart Form Validation**: Client-side validation with animated error messages and icons
- **Interactive Input Fields**: Focus states, hover effects, and smooth transitions
- **Professional Submit Button**: Gradient design with hover animations and icons
- **Data Persistence**: Employee data persists using localStorage across sessions
- **Real-time Preview**: Enhanced preview section with employee counter and beautiful empty states
- **Auto-generated Emails**: Creates professional email addresses for employees
- **Enhanced Display**: Comprehensive employee cards with all details and visual indicators
- **Responsive Layout**: Split-screen design on larger screens, stacked on mobile
- **Cross-Page Persistence**: Added employees appear on both form and dashboard pages
- **Smooth Animations**: Form elements animate in with staggered delays
- **No Backend Required**: Form data is stored locally (as per requirements)

### 🧭 Navigation
- **Enhanced Navbar**: Glassmorphism design with backdrop blur and gradient effects
- **Logo Design**: Custom "ED" logo with hover animations
- **Interactive Navigation**: Buttons with icons, hover effects, and smooth transitions
- **Active State Indicators**: Enhanced visual feedback with shadows and color changes
- **Sticky Navigation**: Stays at top with transparent background
- **Professional Design**: Consistent with the modern theme throughout the app

### 🎨 Enhanced UI/UX Features
- **Modern Design System**: Glassmorphism effects with backdrop blur and transparency
- **Gradient Backgrounds**: Subtle gradients throughout the application
- **Smooth Animations**: Custom CSS animations including fade-in, slide-in, and hover effects
- **Micro-interactions**: Button hover effects, scale transforms, and color transitions
- **Enhanced Typography**: Gradient text effects and improved font hierarchy
- **Professional Icons**: Emoji-based icons for better visual communication
- **Custom Scrollbar**: Styled scrollbars matching the theme
- **Responsive Animations**: Staggered animations for card layouts
- **Enhanced Cards**: Gradient avatars, badges, shadows, and hover effects
- **Visual Feedback**: Loading states, success indicators, and error messages
- **Consistent Spacing**: Improved layout with better spacing and alignment

## Technology Stack

- **Frontend Framework**: React 19.2.0 with TypeScript
- **Styling**: TailwindCSS v4 with custom theme
- **Routing**: React Router DOM v7.9.4
- **Build Tool**: Vite v5.4.21
- **HTTP Client**: Fetch API for external data

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

## Project Structure

```
src/
├── components/
│   └── Navbar.tsx          # Navigation component
├── pages/
│   ├── Dashboard.tsx       # Home/Dashboard with API data
│   └── EmployeeForm.tsx    # Employee form component
├── App.tsx                 # Main app with routing setup
├── main.tsx               # App entry point
└── index.css              # TailwindCSS styles and theme
```

## Key Features Implemented

✅ **Navbar with Home and Employee Form links**
✅ **Home page displaying API data in multiple view formats**
✅ **Table/Card/List view options for employee data**
✅ **Employee form with Name, Designation, Location, and Salary fields**
✅ **Proper routing between pages**
✅ **TailwindCSS for styling**
✅ **No backend posting required (data stored locally)**
✅ **Responsive design for all screen sizes**
✅ **Loading states and error handling**
✅ **Form validation and user feedback**

## API Integration

The dashboard fetches employee data from:
- **Endpoint**: `https://jsonplaceholder.typicode.com/users`
- **Method**: GET
- **Fields Used**: `id`, `name`, `email`

## Design Philosophy

- **Mobile-First**: Responsive design that works on all devices
- **Accessibility**: Proper semantic HTML and ARIA attributes
- **Performance**: Optimized with React hooks and efficient rendering
- **User Experience**: Smooth transitions and intuitive interactions
- **Modern UI**: Clean, professional design with consistent spacing and typography

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)