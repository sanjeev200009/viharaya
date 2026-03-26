# Weediyagoda Maha Viharaya Website

A professional, responsive website for the historic Weediyagoda Maha Viharaya temple built with React, TypeScript, and Tailwind CSS.

## 📁 Project Structure

```
/src/
├── app/
│   ├── App.tsx                          # Main application entry point
│   ├── components/                      # Reusable UI components
│   │   ├── Button.tsx                   # Button components
│   │   ├── NavigationArrows.tsx         # Navigation chevron arrows
│   │   ├── SocialIcons.tsx             # Social media icons
│   │   └── Logo.tsx                     # Temple logo
│   └── sections/                        # Page sections
│       ├── TopBar.tsx                   # Top contact bar
│       ├── NavigationBar.tsx            # Main navigation menu
│       ├── HeroSection.tsx              # Hero banner section
│       ├── AboutSection.tsx             # About temple section
│       ├── GallerySection.tsx           # Image gallery
│       ├── ChiefIncumbentSection.tsx    # Chief Incumbent profile
│       ├── HistorySection.tsx           # Temple history
│       ├── DahamSchoolSection.tsx       # Daham School info
│       └── EventsSection.tsx            # Events section
├── imports/                             # Figma imported assets
│   ├── Final.tsx                        # Original Figma design
│   └── svg-pzd2pgp4n7.ts               # SVG path data
└── styles/                              # Global styles
    ├── fonts.css
    └── theme.css
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

2. Start the development server:
```bash
npm run dev
# or
pnpm dev
```

3. Build for production:
```bash
npm run build
# or
pnpm build
```

## 📦 Dependencies

- **React 18.3.1** - UI library
- **Tailwind CSS 4.1.12** - Utility-first CSS framework
- **Vite 6.3.5** - Build tool and dev server

## 🎨 Design System

### Colors
- **Primary Yellow**: `#fabe06`
- **Secondary Black**: `#252525`
- **Background Cream**: `#f9f1d9`
- **Text Dark**: `#353535`

### Typography
- **Headings**: Cal Sans, Poppins
- **Body**: Quicksand, Montserrat
- **Special**: Times New Roman

## 📱 Sections Overview

### 1. Top Bar (`TopBar.tsx`)
- Black background header
- Contact information (phone & email)
- Located at the very top

### 2. Navigation Bar (`NavigationBar.tsx`)
- Yellow background (`#fabe06`)
- Menu items: Home, About, History, Dhamma, Gallery, Events, Contacts
- Temple logo
- "Read More" button

### 3. Hero Section (`HeroSection.tsx`)
- Large heading: "historical weediyagoda maha viharaya"
- Gradient background
- Description text
- Featured image with decorative circles
- CTA button

### 4. About Section (`AboutSection.tsx`)
- "Weediyagoda Sri Natha Dewalaya" title
- Content card with border
- Two featured images
- Navigation arrows
- Yellow footer bar with quote

### 5. Gallery Section (`GallerySection.tsx`)
- Four image grid
- Full-width display
- Centered layout

### 6. Chief Incumbent Section (`ChiefIncumbentSection.tsx`)
- Profile card with image
- Name and title
- Description text
- Content box with border
- Navigation controls

### 7. History Section (`HistorySection.tsx`)
- Cream background with texture
- "History of Weediyagoda Raja Maha Viharaya" heading
- Content card with description
- Two side images
- Navigation arrows

### 8. Daham School Section (`DahamSchoolSection.tsx`)
- "Weediyagoda Daham School" heading
- Content box with border
- Two images (left side)
- Description text
- Navigation controls

### 9. Events Section (`EventsSection.tsx`)
- "happening around the year Events" heading
- Content placeholder box

## 🔧 Component Details

### Button Component (`Button.tsx`)
Three variants available:
- `primary` - Yellow background, black text
- `secondary` - Black background, yellow text
- `outline` - Cream background with border

### Navigation Arrows (`NavigationArrows.tsx`)
- Left and right chevron buttons
- Reusable across sections
- Configurable positioning via className

### Social Icons (`SocialIcons.tsx`)
- Facebook
- Instagram
- Twitter
- LinkedIn

## 🖼️ Assets

All images are imported from Figma using the `figma:asset` scheme:
```typescript
import imgName from "figma:asset/[hash].png";
```

SVG paths are imported from:
```typescript
import svgPaths from "../../imports/svg-pzd2pgp4n7";
```

## 💻 Development Guide

### Adding a New Section

1. Create a new file in `/src/app/sections/`:
```typescript
// /src/app/sections/NewSection.tsx
export function NewSection() {
  return (
    <div className="...">
      {/* Your content */}
    </div>
  );
}
```

2. Import and add to App.tsx:
```typescript
import { NewSection } from "./sections/NewSection";

export default function App() {
  return (
    <div className="bg-white relative size-full">
      {/* Other sections */}
      <NewSection />
    </div>
  );
}
```

### Creating Reusable Components

1. Create component in `/src/app/components/`:
```typescript
// /src/app/components/Card.tsx
interface CardProps {
  title: string;
  content: string;
}

export function Card({ title, content }: CardProps) {
  return (
    <div className="...">
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
}
```

2. Import where needed:
```typescript
import { Card } from "../components/Card";
```

## 🎯 Best Practices

1. **Keep components focused** - Each component should have a single responsibility
2. **Use TypeScript interfaces** - Define props interfaces for type safety
3. **Maintain consistent naming** - Use PascalCase for components, camelCase for functions
4. **Reuse components** - Extract common patterns into reusable components
5. **Keep sections independent** - Sections should be self-contained

## 📝 Customization

### Changing Colors
Update Tailwind classes throughout the components:
- Replace `#fabe06` with your primary color
- Replace `#252525` with your text color
- Update background colors as needed

### Modifying Layout
The design uses absolute positioning for precise control. To modify:
1. Adjust `top`, `left`, `right`, `bottom` values
2. Update width and height values
3. Modify spacing with `gap-[]` and `px-[]`, `py-[]` classes

### Adding Interactivity
Add click handlers to buttons and navigation:
```typescript
<button onClick={() => console.log('Clicked!')}>
  Click Me
</button>
```

## 🐛 Troubleshooting

### Images not loading
- Verify image paths use `figma:asset` scheme correctly
- Check that image hashes match imported files

### Fonts not displaying
- Ensure fonts are imported in `/src/styles/fonts.css`
- Verify font family names in Tailwind classes

### Layout issues
- Check absolute positioning values
- Verify parent container has correct dimensions
- Ensure `relative` positioning on parent elements

## 📄 License

This project is created for Weediyagoda Maha Viharaya.

## 🤝 Contributing

To contribute to this project:
1. Create a new branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📞 Support

For questions or issues, please contact the development team.

---

**Built with ❤️ for Weediyagoda Maha Viharaya**
