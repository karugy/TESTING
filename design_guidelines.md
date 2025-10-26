# Shopping List App Design Guidelines

## Design Approach
**Utility-Focused Design System Approach** - Using Material Design principles adapted for a productivity tool that emphasizes efficiency, learnability, and mobile-first usage patterns for in-store shopping.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Light mode: 25 80% 45% (Deep teal-green)
- Dark mode: 25 70% 55% (Lighter teal-green)

**Surface Colors:**
- Light backgrounds with subtle gray tones
- Dark mode with rich charcoal surfaces
- Category accent colors: Protein (red-orange), Groceries (blue), Vegetables (green), Fruits (purple)

### B. Typography
- **Primary:** Inter via Google Fonts CDN
- **Hierarchy:** Large headings (text-2xl), medium section titles (text-lg), body text (text-base), small labels (text-sm)
- **Weights:** Regular (400) for body, Medium (500) for labels, Semibold (600) for headings

### C. Layout System
**Tailwind Spacing Units:** Consistent use of 2, 4, 6, and 8 units
- Tight spacing: p-2, m-2 for compact elements
- Standard spacing: p-4, m-4 for general layout
- Generous spacing: p-6, m-6 for section separation
- Large spacing: p-8, m-8 for major layout breaks

### D. Component Library

**Navigation:**
- Clean header with app title and user avatar
- Bottom tab navigation for mobile (List, Categories, Profile)
- Floating action button for quick item addition

**Forms:**
- Rounded input fields with subtle borders
- Category dropdown with color-coded options
- Inline editing for list items
- Swipe actions for mobile delete/edit

**Data Display:**
- Card-based item layout with checkboxes
- Category headers with item counts
- Progress indicators for shopping completion
- Empty states with helpful illustrations

**Interactive Elements:**
- Primary buttons with the teal brand color
- Ghost buttons for secondary actions
- Toggle switches for item completion
- Drag handles for reordering items

### E. Mobile-First Considerations
- Large touch targets (min 44px)
- One-handed operation optimization
- Quick add/check-off interactions
- Offline capability indicators
- Pull-to-refresh functionality

## Key Design Principles
1. **Efficiency First:** Minimize taps needed to add, check, or edit items
2. **Visual Hierarchy:** Clear categorization with color coding and spacing
3. **Accessibility:** High contrast ratios and clear focus states for all interactive elements
4. **Consistency:** Unified spacing system and component patterns throughout
5. **Mobile Optimization:** Touch-friendly interface designed for in-store use

The design should feel like a refined productivity tool rather than a flashy consumer app, focusing on clarity and speed of use while shopping.