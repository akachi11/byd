# BYD Showroom Components - Integration Guide

## Overview

The showroom has been split into two reusable, Tailwind CSS-styled components:

- **AllModelsPage**: Display all models in a grid with filtering and search
- **ModelDetailsPage**: Display detailed information for a single model

## Files Created

### Components

- `/src/pages/AllModelsPage.tsx` - Grid view of all models
- `/src/pages/ModelDetailsPage.tsx` - Single model details view

### Data

- `/src/data/models.ts` - Model data export

### Example

- `/src/AppExample.tsx` - Example integration in App component

## Quick Start

### 1. Import Components

```tsx
import { useState } from "react";
import AllModelsPage from "./pages/AllModelsPage";
import ModelDetailsPage from "./pages/ModelDetailsPage";
import { MODELS } from "./data/models";
import type { BYDModel } from "./pages/AllModelsPage";
```

### 2. Set Up State

```tsx
const [selectedModel, setSelectedModel] = useState<BYDModel | null>(null);
```

### 3. Render Components

```tsx
export default function App() {
  return selectedModel ? (
    <ModelDetailsPage
      model={selectedModel}
      onBack={() => setSelectedModel(null)}
    />
  ) : (
    <AllModelsPage models={MODELS} onSelect={setSelectedModel} />
  );
}
```

## Component Props

### AllModelsPage

```tsx
interface AllModelsPageProps {
  models: BYDModel[]; // Array of BYD models
  onSelect: (model: BYDModel) => void; // Callback when model is selected
}
```

**Features:**

- Grid layout (responsive: 1 col on mobile, 2 on tablet, 3 on desktop)
- Search functionality
- Filter by series, body type
- Hover animations
- Model statistics preview

### ModelDetailsPage

```tsx
interface ModelDetailsPageProps {
  model: BYDModel; // The selected model
  onBack: () => void; // Callback to go back to all models
}
```

**Features:**

- Full model details with hero image
- Variant selector with comparison
- Gallery with image navigation
- Quick stats (0-100, top speed, range, etc.)
- Key features list
- Quote request modal
- Responsive design

## Data Structure

### BYDModel Interface

```tsx
interface BYDModel {
  id: string;
  name: string;
  series: "Ocean" | "Dynasty" | "Yangwang" | "Denza";
  bodyType: string;
  segment: string;
  tagline: string;
  description: string;
  launched: string;
  primaryRegions: string[];
  topRegion: string;
  trunkLiters: number;
  seatingCapacity: number;
  variants: ModelVariant[];
  keyFeatures: string[];
  color: string; // Hex color for the model
  accentColor: string; // Secondary accent color
  image: string; // Hero image URL
  gallery: string[]; // Array of image URLs
  dimensions: {
    length: number;
    width: number;
    height: number;
    wheelbase: number;
  };
}
```

## Styling Notes

All components use **Tailwind CSS** with:

- Dark theme (black background, white text)
- Responsive design (mobile-first approach)
- Custom colors per model (using `style` prop for dynamic colors)
- Smooth animations via Framer Motion
- Supports custom CSS variables for brand colors

## Customization

### Change Colors

Edit `/src/data/models.ts` and update `color` and `accentColor` fields for each model.

### Add New Models

Add new model objects to the `MODELS` array in `/src/data/models.ts`.

### Modify Filtering

In `AllModelsPage.tsx`, update the `filters` array:

```tsx
const filters = [
  "All",
  "Ocean",
  "Dynasty",
  "Yangwang",
  "Sedan",
  "SUV",
  "Hatchback",
];
```

### Customize Modal

Edit the `QuoteModal` component in `ModelDetailsPage.tsx` to change form fields or submission logic.

## Dependencies

Required packages (already installed):

- `react` - UI library
- `framer-motion` - Animations
- `tailwindcss` - Styling

No additional packages needed!

## Notes

- The old `Showroom.tsx` component is no longer needed and can be deleted
- Both components are fully self-contained and can be used independently
- TypeScript interfaces are exported from `AllModelsPage.tsx`
- All styling is done with Tailwind, no external CSS files needed
