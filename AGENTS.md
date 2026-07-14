# AGENTS.md — Sylva Project Knowledge Base

> **This file is the single source of truth for any AI agent working on this repository.**
> Read this file in full before making any changes, writing any code, or forming any opinions about what needs to be improved.

---

## 1. Project Overview

### Name
**Sylva**

### Tagline
*"Where Nature Meets Intelligence."*

### Brand Philosophy
Sylva is built around the idea of **luminous intelligence** — AI that is transparent, traceable, and explainable. The brand aesthetic reflects this: clean glass surfaces, soft ambient glows, and a warm light-on-dark palette that feels scientific yet approachable. Every design decision reinforces trust and clarity.

### Product Vision
Sylva is an explainable AI platform for Iris flower classification. It is designed not just to produce predictions, but to actively show users **why** a prediction was made — providing step-by-step explanations, confidence scores, and botanical context alongside every result.

### Purpose
Sylva classifies Iris flowers (Setosa, Versicolor, Virginica) from four biometric measurements — sepal length, sepal width, petal length, petal width — using a custom K-Nearest Neighbours (KNN) algorithm. The application targets botanical researchers, students, and anyone curious about explainable AI in a biological context.

### What Makes Sylva Different from a Typical Iris Classifier
A standard Iris classifier returns a label. Sylva returns:
- The predicted species name
- A confidence percentage
- A ranked probability distribution across all three species
- A natural-language explanation from the "AI Botanical Analyst" describing *which* biometric markers drove the decision
- Species-level educational context and ecological facts
- Side-by-side specimen comparison (Compare Studio)
- Full model transparency including algorithm configuration, train/test split, and performance metrics (Model Insights)

Sylva treats explainability as a first-class feature, not an afterthought.

---

## ## 2. Current Project Status

### ✅ Functional Development Complete (Phases 2A, 2B, 3, 4, 5 & 6)

#### Frontend & Architecture

* Project initialized with **Vite + React**

* **Tailwind CSS v3** installed and configured with full design token mapping

* **PostCSS** configured with Tailwind and Autoprefixer

* **react-router-dom v7** installed and routing fully wired

* Global CSS design system established (`src/index.css`)

* All CSS custom properties (`:root` variables) defined

* Custom utility classes defined (`.glass-card`, `.glass-panel`, `.aurora-glow`, `.ambient-shadow`, `.flow-arrow`, `.ai-step-line`, `.text-gradient`, `.animate-float`, `.custom-scrollbar`)

* Custom range slider overrides implemented globally

* All layout components created:

  * `Navbar`
  * `Footer`
  * `PageContainer`

* All reusable UI components created:

  * `Button`
  * `Card`
  * `Badge`
  * `Slider`
  * `MetricCard`

* All four application pages completed and fully integrated:

  * `Landing`
  * `Analysis`
  * `Compare`
  * `Insights`

* UI fidelity restored to match the locked Google Stitch design

* Material Symbols integration completed

* Google Fonts integration completed

* Glassmorphism, gradients, spacing, and background parity achieved

* Responsive layouts verified across all application pages

* Shared application architecture established through reusable utilities and centralized configuration

#### Machine Learning Engine

* Embedded Iris dataset (`iris.json`) integrated
* Pure JavaScript dataset loader implemented (`dataset.js`)
* Deterministic train/test split implemented using a seeded LCG + Fisher–Yates shuffle (`split.js`)
* Custom StandardScaler implemented (`scaler.js`)
* Custom K-Nearest Neighbors classifier implemented (`knn.js`)
* Performance metrics engine implemented (`metrics.js`)
* Model wrapper implemented (`model.js`)
* Entire ML engine verified independently
* End-to-end ML pipeline verified
* Final verified model accuracy: **93.33%**
* Repository builds successfully (`npm run build`)

#### Application State

* `ModelContext` fully integrated as the application's single source of truth
* Model initialization lifecycle implemented
* Prediction pipeline implemented
* Comparison pipeline implemented
* Model evaluation metrics integrated
* Model configuration metadata exposed
* Dirty-state management implemented
* Placeholder lifecycle implemented across all interactive pages

#### Analysis Studio

* Hybrid slider and numeric input controls implemented
* Live prediction workflow connected to the custom KNN model
* Dynamic prediction card implemented
* Dynamic confidence distribution implemented
* Dynamic species ranking implemented
* AI Botanical Analyst implemented
* Dynamic Species Overview implemented
* Deterministic explanation engine implemented
* Prediction invalidation implemented on measurement changes

#### Compare Studio

* Independent Flower A and Flower B prediction pipelines implemented
* Dual prediction workflow completed
* AI Comparison Summary implemented
* Dynamic Trait Comparison Matrix implemented
* Deterministic comparison reasoning engine implemented
* Shared prediction architecture reused from Analysis Studio

#### Model Insights

* Live model performance metrics integrated
* Dynamic confusion matrix implemented
* Dynamic model configuration implemented
* Evaluation metrics connected directly to the ML engine
* Semantic accessibility improvements applied to data tables
* Responsive rendering verified

#### Code Quality

* Shared feature configuration established
* Shared formatting utilities implemented
* Deterministic utility modules created for explanations and comparison reasoning
* Minimal duplication across pages
* Context-driven state management completed
* Production build verified successfully

---

### 📌 Architecture Status

* The functional architecture of Sylva is complete and considered frozen.
* Do **not** refactor `ModelContext` unless explicitly instructed.
* Do **not** replace the custom JavaScript ML engine.
* Do **not** introduce additional global state managers.
* Do **not** reorganize files solely for architectural preference.
* Future development should focus on refinement rather than architectural changes.

---

### ⏳ Remaining Work

#### Phase 7 — Polish & Deployment Preparation

* UI micro-interactions
* Page transitions and animations
* Visual polish and refinement
* Optional accessibility audit
* Performance optimization
* Final deployment preparation

**The functional architecture of Sylva is complete and considered stable. Remaining work is limited to visual polish, performance optimization, accessibility refinements, and deployment preparation.**

**The custom JavaScript ML engine is complete and verified. Do not modify or refactor the ML engine unless explicitly instructed. The project architecture is considered stable and future work should prioritize refinement over structural changes.**

---

## 3. UI Design

### Design Philosophy
The UI follows a **glassmorphism-first, premium light-mode** aesthetic. The design language is intentionally refined — it evokes a scientific instrument: precise, clean, luminous. It should never feel like a generic dashboard or a utility tool.

### Visual Language
- **Background**: Warm ivory (`#FCFBF7`) — not pure white. This warmth prevents harshness.
- **Frosted glass panels**: Cards and containers use `rgba(255,255,255,0.7)` backgrounds with `backdrop-filter: blur(24px)` — giving a layered, airy depth.
- **Ambient glow orbs**: Three fixed, blurred color circles (aurora-blue top-right, lavender-mist bottom-left, ocean-teal center) sit behind all content via CSS `filter: blur(120px)` at low opacity. These are rendered in `PageContainer` and persist across all pages.
- **Primary color**: Near-black navy (`#030611`) — used for headings, interactive elements, and high-emphasis text.
- **Accent palette**: Aurora blue (`#0099FF`), Ocean teal (`#0D9488`), Soft gold (`#F59E0B`), Lavender mist (`#E9D5FF`), Moss green (`#4D7C0F`).

### Layout Principles
- Max content width: `1280px` (`--spacing-container-max`)
- Desktop horizontal padding: `64px` (`--spacing-margin-desktop`)
- Mobile horizontal padding: `20px` (`--spacing-margin-mobile`)
- Section vertical spacing: `120px` (`--spacing-section-gap`)
- Gutter between grid items: `32px` (`--spacing-gutter`)
- All major content sections are wrapped in `max-w-container-max mx-auto`

### Typography
Three font families are used. They must not be swapped.

| Role | Font | Tailwind Key |
|---|---|---|
| Headlines & display | Hanken Grotesk | `font-headline-lg`, `font-display-lg`, `font-headline-md` |
| Body & UI text | Inter | `font-body-lg`, `font-body-md` |
| Labels, monospace, metadata | JetBrains Mono | `font-label-sm` |

Font sizes are defined as named scales in `tailwind.config.js`:
- `text-display-lg`: 64px, tracking -0.04em, weight 700
- `text-headline-lg`: 40px, tracking -0.02em, weight 600
- `text-headline-md`: 24px, weight 600
- `text-body-lg`: 18px, weight 400
- `text-body-md`: 16px, weight 400
- `text-label-sm`: 12px, tracking 0.05em, weight 500

Fonts are loaded via Google Fonts (linked in the HTML `<head>` or via CSS import — currently loaded through the Stitch design system).

### Spacing Philosophy
Spacing uses named Tailwind tokens that map to CSS variables. Always use the named token (`px-margin-desktop`, `py-section-gap`, `gap-gutter`) rather than hardcoded pixel values, to maintain system consistency.

### Motion Philosophy
- Scroll-triggered entrance animations: elements enter with `opacity-0 translate-y-10` and animate to `opacity-100 translate-y-0` via an `IntersectionObserver` (implemented in `Landing.jsx`).
- Hover transitions: `transition-all duration-300` or `duration-500` with `hover:shadow-2xl`, `hover:scale-105`, and `hover:-translate-y-0.5`.
- Button press feedback: `active:scale-95`.
- Floating animation: `.animate-float` uses a 6-second ease-in-out `translateY` keyframe.
- All motion is subtle and purposeful. Do not add motion that doesn't exist in the design.

### Glassmorphism Usage
Two levels of glass are defined globally:

**`.glass-card`** (stronger, used for primary content cards):
```css
background: rgba(255, 255, 255, 0.7);
backdrop-filter: blur(24px);
border: 1px solid rgba(226, 232, 240, 0.8);
box-shadow: 0 4px 24px -4px rgba(3,6,17,0.04), 0 12px 48px -12px rgba(3,6,17,0.02);
border-radius: 24px;
```

**`.glass-panel`** (lighter, used for nested panels and feature cards):
```css
background: rgba(255, 255, 255, 0.4);
backdrop-filter: blur(20px);
border: 1px solid rgba(226, 232, 240, 0.5);
```

### Aurora / Background Effects
The `PageContainer` renders three fixed ambient glow orbs at `-z-10`:
- **Top-right**: `w-[500px] h-[500px]` circle, `bg-aurora-blue`, blurred with `.aurora-glow`
- **Bottom-left**: `w-[600px] h-[600px]` circle, `bg-lavender-mist`, blurred with `.aurora-glow`
- **Center**: `w-[800px] h-[800px]` circle, `bg-ocean-teal/10`, blurred with `.aurora-glow`

`.aurora-glow` applies `filter: blur(120px); opacity: 0.15; pointer-events: none;`

These glows are **global** — they appear on every page because every page uses `PageContainer`.

### Component Consistency Rules
- All cards use 24px border radius minimum (`rounded-[24px]`)
- All interactive cards use `hover:shadow-2xl transition-all duration-500 group`
- All icon containers use `material-symbols-outlined` (Google Material Symbols)
- All label text uses `font-label-sm text-label-sm uppercase tracking-widest`
- All section headings use `font-headline-lg text-headline-lg`
- All body copy uses `font-body-md text-body-md text-on-surface-variant`

### Desktop-First Approach
The design is desktop-first. Responsive breakpoints (`md:`, `lg:`) are used to adapt layouts for smaller screens, but the primary design target is a 1280px-wide desktop viewport. Mobile adaptations collapse multi-column grids to single-column.

### Navigation Structure
The `Navbar` is **fixed** to the top of the viewport (`fixed top-4`). It is a floating pill-shaped bar with glassmorphism styling (`bg-surface-container-lowest/60 backdrop-blur-xl`). It contains:
- Left: "Sylva" brand wordmark (links to `/`)
- Center: Navigation links (Home, Analysis Studio, Compare Studio, Model Insights)
- Right: Empty spacer div (for centering symmetry)

Active route detection uses `useLocation()` from react-router-dom to underline the current page link.

The `Footer` contains four sections: brand description, Platform links, Ethical Framework links, and Resources links. It appears on all pages via `PageContainer`.

---

## 4. Design Source

### Google Stitch
The entire UI for Sylva was designed in **Google Stitch** (Stitch Project ID: `1854369302147755310`). Stitch functions as the professional design handoff tool — equivalent to a locked Figma specification.

### The Stitch design is the locked source of truth.
This means:
- The React implementation must match the Stitch design with 100% visual fidelity.
- No section, component, layout, or style should be changed without explicit instruction from the project owner.
- Future agents must never redesign, simplify, modernize, or "improve" any part of the UI on their own initiative.
- If a visual difference exists between the React output and the Stitch design, it is a **bug to be fixed**, not a design decision to be made.
- The Stitch design freezes layout, spacing, typography, color, border radius, shadows, section order, component placement, and visual hierarchy.

### How to Reference the Stitch Design
The Stitch HTML exports for all four pages have been saved as scratch files in:
```
C:\Users\hp\.gemini\antigravity-ide\brain\93eb08ba-33e5-4629-bf01-abd65d8462cd\scratch\
  landing.html
  analysis.html
  compare.html
  insights.html
```
These HTML files are the ground truth for CSS values, class names, layout structure, and content when performing fidelity audits.

---

## 5. Frontend Architecture

### Technology Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | React | ^19.2.7 |
| Build tool | Vite | ^8.1.0 |
| Routing | react-router-dom | ^7.18.0 |
| CSS framework | Tailwind CSS | ^3.4.x |
| PostCSS | postcss + autoprefixer | ^8.5.x / ^10.5.x |
| Linting | oxlint | ^1.69.0 |

**Important:** Tailwind v3 must be used. Tailwind v4 breaks the PostCSS integration and the project will fail to build. The `tailwindcss` package is pinned to `^3.4`.

### Tailwind Configuration (`tailwind.config.js`)
Tailwind is configured in **extend mode**, adding custom tokens without overriding defaults. Every design token maps to a CSS custom property defined in `src/index.css`:

- `colors`: All `--color-*` variables are mapped (primary, secondary, surface variants, aurora-blue, ocean-teal, lavender-mist, soft-gold, warm-ivory, moss-green, and species colors)
- `borderRadius`: Maps to `--radius-*` variables
- `spacing`: Maps to `--spacing-*` variables (gutter, margin-desktop, margin-mobile, section-gap, container-max)
- `fontFamily`: Maps Hanken Grotesk, Inter, JetBrains Mono to named keys
- `fontSize`: Maps named type scale (display-lg, headline-lg, headline-md, body-lg, body-md, label-sm)
- `darkMode`: Set to `"class"` (dark mode not currently implemented)
- `content`: Scans `./index.html` and `./src/**/*.{js,ts,jsx,tsx}`

### CSS Variables (`src/index.css`)
All design tokens are defined in `:root` inside `@layer base`. The complete token list includes:

**Color tokens** (prefixed `--color-`):
`surface-tint`, `surface-bright`, `surface-dim`, `background`, `surface-variant`, `surface-container`, `surface-container-lowest`, `surface-container-low`, `surface-container-high`, `surface-container-highest`, `on-surface`, `on-surface-variant`, `on-background`, `primary`, `on-primary`, `primary-container`, `on-primary-container`, `primary-fixed`, `primary-fixed-dim`, `on-primary-fixed`, `on-primary-fixed-variant`, `secondary`, `on-secondary`, `secondary-container`, `on-secondary-container`, `secondary-fixed`, `secondary-fixed-dim`, `on-secondary-fixed`, `on-secondary-fixed-variant`, `tertiary`, `on-tertiary`, `tertiary-container`, `on-tertiary-container`, `tertiary-fixed`, `tertiary-fixed-dim`, `on-tertiary-fixed`, `on-tertiary-fixed-variant`, `error`, `on-error`, `error-container`, `on-error-container`, `outline`, `outline-variant`, `inverse-surface`, `inverse-on-surface`, `inverse-primary`, `surface-tint`, `aurora-blue` (#0099FF), `ocean-teal` (#0D9488), `lavender-mist` (#E9D5FF), `soft-gold` (#F59E0B), `warm-ivory` (#FCFBF7), `moss-green` (#4D7C0F), `setosa`, `versicolor`, `virginica`.

**Spacing tokens** (prefixed `--spacing-`):
`gutter` (32px), `unit` (8px), `margin-desktop` (64px), `section-gap` (120px), `margin-mobile` (20px), `container-max` (1280px).

**Border radius tokens** (prefixed `--radius-`):
`default` (0.25rem), `lg` (0.5rem), `xl` (0.75rem), `full` (9999px).

**Species placeholder colors**: `--color-setosa` (#0D9488), `--color-versicolor` (#F59E0B), `--color-virginica` (#E9D5FF). These will be used in future data visualization components.

### Folder Structure
```
Sylva Project/
├── index.html                  # Vite entry HTML
├── vite.config.js              # Vite config (React plugin only)
├── tailwind.config.js          # Tailwind design token config
├── postcss.config.js           # PostCSS: tailwindcss + autoprefixer
├── package.json                # Dependencies and npm scripts
├── .oxlintrc.json              # Oxlint linting config
├── .gitignore
├── public/                     # Static assets (favicon, etc.)
├── dist/                       # Production build output (git-ignored)
└── src/
    ├── main.jsx                # React root mount point
    ├── App.jsx                 # Router + ModelProvider setup
    ├── index.css               # Global design system (tokens + utilities)
    ├── App.css                 # (Legacy Vite template CSS — largely unused)
    ├── assets/                 # Static asset imports (images, SVGs)
    ├── context/
    │   └── ModelContext.jsx    # Global state shell (no ML logic)
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx      # Fixed top navigation bar
    │   │   ├── Footer.jsx      # Site footer
    │   │   └── PageContainer.jsx # Page wrapper: Navbar + Aurora + Footer
    │   └── ui/
    │       ├── Button.jsx      # Multi-variant button
    │       ├── Card.jsx        # Multi-variant card container
    │       ├── Badge.jsx       # Color-coded label badge
    │       ├── Slider.jsx      # Labeled range input
    │       └── MetricCard.jsx  # Performance metric display card
    └── pages/
        ├── Landing.jsx         # Home page (/)
        ├── Analysis.jsx        # Analysis Studio (/analysis)
        ├── Compare.jsx         # Compare Studio (/compare)
        └── Insights.jsx        # Model Insights (/insights)
```

### Routing Architecture (`App.jsx`)
The app uses `BrowserRouter` from react-router-dom. `ModelProvider` wraps the entire router so all pages have access to model state:

```jsx
<ModelProvider>
  <Router>
    <Routes>
      <Route path="/"          element={<Landing />} />
      <Route path="/analysis"  element={<Analysis />} />
      <Route path="/compare"   element={<Compare />} />
      <Route path="/insights"  element={<Insights />} />
    </Routes>
  </Router>
</ModelProvider>
```

There are no nested routes, no dynamic segments, and no 404 route currently defined.

---

## 6. Context Architecture

### File: `src/context/ModelContext.jsx`

### Why it Exists
`ModelContext` exists to provide a shared global state layer that separates UI state from component props. When the KNN engine is eventually integrated, the ML logic will write its results into this context, and all consuming components will reactively update. This avoids prop-drilling across deeply nested component trees.

### What it Contains
The context exposes **three independent state slices** and their setters:

**`modelState` / `setModelState`**
Holds the lifecycle state of the ML model itself:
```js
{
  isInitialized: false,     // Has the model been set up?
  trainingData: null,       // Training dataset (future: Iris CSV rows)
  testingData: null,        // Testing dataset
  scaler: null,             // Feature normalization utility
  metrics: {
    accuracy: 0,
    precision: 0,
    recall: 0,
    f1Score: 0
  },
  confusionMatrix: null     // 3x3 matrix of predicted vs actual
}
```

**`predictionState` / `setPredictionState`**
Holds the active prediction and slider values from the Analysis Studio:
```js
{
  latestPrediction: null,   // Predicted species string
  confidence: 0,            // Probability of top prediction (0–1)
  sliderValues: {
    sepalLength: 5.1,       // Default Iris setosa measurement
    sepalWidth: 3.5,
    petalLength: 1.4,
    petalWidth: 0.2
  }
}
```

**`comparisonState` / `setComparisonState`**
Holds data for the Compare Studio's A/B specimen comparison:
```js
{
  models: [],               // Array of model run descriptors
  selectedModelId: null     // Currently highlighted model
}
```

### What it Intentionally Does NOT Contain
- No KNN algorithm
- No data loading
- No fetch calls
- No computation of any kind
- No CSV parsing
- No distance calculations

The context is a **pure state container**. All ML logic must be implemented separately and write its results into the context via the provided setters.

### Custom Hook
`useModel()` is exported for consuming components:
```js
const { modelState, predictionState, setModelState, setPredictionState } = useModel();
```
It throws an error if called outside `ModelProvider`.

---

## 7. Current Components

### Layout Components

#### `Navbar` (`src/components/layout/Navbar.jsx`)
- Fixed-position floating pill at the top of the viewport
- Uses `useLocation()` to detect the active route and highlight the current nav link with a bottom border and `text-primary`
- Contains: brand wordmark (left), nav links (center), empty spacer (right)
- Nav links: Home (`/`), Analysis Studio (`/analysis`), Compare Studio (`/compare`), Model Insights (`/insights`)
- Does not accept props — it is fully self-contained

#### `Footer` (`src/components/layout/Footer.jsx`)
- Full-width site footer with top border
- Three link columns: Platform, Ethical Framework, Resources
- Uses `<Link>` from react-router-dom for internal routes
- Displays copyright: "© 2024 Sylva AI. Luminous Intelligence."
- Does not accept props

#### `PageContainer` (`src/components/layout/PageContainer.jsx`)
- The universal page wrapper. Every page must use this component.
- Renders the warm-ivory background (`bg-warm-ivory`)
- Renders the three fixed aurora glow orbs (aurora-blue, lavender-mist, ocean-teal)
- Renders `<Navbar />` at the top
- Renders `{children}` in a `<main>` with `flex-1`
- Renders `<Footer />` at the bottom
- Accepts: `children` (required)

### UI Components

#### `Button` (`src/components/ui/Button.jsx`)
**Props**: `variant` (string), `className` (string), `...props` (spread to `<button>`)

**Variants**:
| Variant | Use Case | Style |
|---|---|---|
| `primary` | Main CTA | Dark background, white text, primary shadow |
| `secondary` | Secondary action | Glass panel, outline border, hover white |
| `white` | On dark backgrounds (CTA section) | White background, primary text, hover scale |
| `full` | Full-width action (Analysis Studio) | Full width, primary bg, flex with icon |

Base classes: `px-10 py-4 rounded-2xl font-headline-md text-body-md transition-all`

#### `Card` (`src/components/ui/Card.jsx`)
**Props**: `variant` (string), `className` (string), `children`, `...props`

**Variants**:
| Variant | Use Case |
|---|---|
| `glass` | Primary content cards (default) — uses `.glass-card` |
| `panel` | Nested feature panels — uses `.glass-panel` with white/40 border |
| `solid` | Bright white panels with light border and shadow |
| `glow` | Near-white with soft glow shadow and backdrop blur |

Base classes: `rounded-[24px] p-8`

#### `Badge` (`src/components/ui/Badge.jsx`)
**Props**: `color` (string), `className` (string), `children`, `...props`

Renders an uppercase, monospaced, pill-shaped label badge. Used for section labels, status indicators, and tags.

**Colors**: `primary`, `secondary`, `aurora` (aurora-blue), `ocean` (ocean-teal), `lavender` (lavender-mist)

#### `Slider` (`src/components/ui/Slider.jsx`)
**Props**: `label` (string), `value` (number), `min` (string/number), `max` (string/number), `step` (string, default `'0.1'`), `color` (string), `onChange` (function), `...props`

Renders a labeled range input with:
- Label (uppercase monospace, left-aligned)
- Current value display (right-aligned, bold, primary color)
- Custom-styled `<input type="range">` — accent color switches based on `color` prop

**Note**: In the current implementation, the Analysis and Compare pages render their sliders inline (not via the `Slider` component) to match exact Stitch styling with inline `style` props for accent color. The `Slider` component is available for future use.

#### `MetricCard` (`src/components/ui/MetricCard.jsx`)
**Props**: `title` (string), `value` (string/number), `description` (string), `footer` (string, optional)

Wraps `Card` (glass variant) to display a single performance metric (Accuracy, Precision, Recall, F1 Score). Layout:
- Uppercase label (secondary color) at top
- Large bold value in primary color
- Description text (on-surface-variant)
- Optional footer note in secondary color

---

## 8. Pages

### Landing (`/`) — `src/pages/Landing.jsx`
**Purpose**: Marketing homepage. Introduces Sylva, communicates the value proposition, and drives users to the Analysis Studio.

**Layout**: Full-width, single-column sections stacked vertically.

**Major Sections**:
1. **Hero**: Full-viewport centered section. Animated badge ("Intelligence Redefined"), large display headline ("Where Nature Meets Intelligence"), body copy, two CTA buttons (Launch Analysis, View Insights).
2. **Features**: Three-column glass-panel card grid. Cards: Explainable Predictions, Confidence Insights, Compare & Discover. Each has a colored icon container, heading, and body copy.
3. **How It Works**: Three-step process flow (Adjust Measurements → AI Analysis → Understand Result) with numbered circles, connected by a gradient horizontal line on desktop.
4. **Platform Preview**: 12-column grid. Left (4 cols): Mini Analysis Studio mockup with two sliders and a "Run Prediction" button. Right (8 cols): Two stacked result cards (active result + probability index) and an "AI Botanical Analyst" explanation card.
5. **Why Sylva?**: Two-column layout. Left: Long-form copy + researcher avatar stack. Right: Three stat cards (150 Samples, 3 Species, Custom KNN), each with a left-side accent border.
6. **Final CTA**: Dark gradient panel (from `--color-primary` via `--color-primary-container` to `--color-primary-fixed`) with rounded-[64px] corners. White headline, white "Launch Analysis Studio" button, three feature badge pills.

**Scroll Animation**: An `IntersectionObserver` (via `useEffect`) watches `.scroll-animate` elements and adds `opacity-100 translate-y-0` when they enter the viewport.

**Status**: ✅ Implemented. Minor CTA gradient contrast issue observed and partially investigated.

---

### Analysis Studio (`/analysis`) — `src/pages/Analysis.jsx`
**Purpose**: The primary prediction tool. Users adjust four Iris measurements via sliders and trigger a prediction.

**Layout**: Two-column grid (`lg:grid-cols-12`, left=5 cols, right=7 cols), preceded by a page header.

**Major Sections**:
1. **Header**: Page label ("Analysis Studio" in aurora-blue), `<h1>` display heading ("Explore an Iris Specimen"), body copy description.
2. **Left Column — Flower Measurements**: A `glass-card` containing four labeled range sliders (Sepal Length, Sepal Width, Petal Length, Petal Width) with their default values and cm ranges, followed by a "Run Prediction" button and disclaimer text.
3. **Right Column — AI Results**: Three stacked `glass-card` containers:
   - **Prediction Focus Card**: Displays predicted species ("Iris Setosa"), confidence badge, and a large percentage number (99.4%).
   - **Confidence Distribution**: Ranked list of all three species with inline horizontal progress bars and percentage labels.
   - **AI Botanical Analyst**: Two-step vertical timeline (`.ai-step-line` connector) with "Primary Marker Identified" and "Secondary Corroboration" explanations in natural language.
4. **Species Overview**: A fourth glass-card with botanical characteristics list and an "Interesting Fact" panel.

**Status**: ✅ Implemented (static UI only, sliders are non-functional, predictions are hardcoded).

---

### Compare Studio (`/compare`) — `src/pages/Compare.jsx`
**Purpose**: Side-by-side comparison of two Iris specimens. Users adjust measurements for Flower A and Flower B independently and see how AI predictions differ.

**Layout**: Three-column asymmetric grid (`lg:grid-cols-[1fr_1.2fr_1fr]`), preceded by a centered page header. The center column is slightly scaled up (`lg:scale-105`) to create visual hierarchy.

**Major Sections**:
1. **Header**: Centered label, display heading ("Compare Two Iris Specimens"), body copy.
2. **Flower A Column**: Four sliders (defaults: 5.1/3.5/1.4/0.2 cm), prediction result card (Iris Setosa, 98.2%).
3. **AI Comparison Summary Column** (center, elevated): Narrative explanation of the comparison, two compact stat cards (Prediction Diff: +1.3%, Key Variance: Petal Length).
4. **Flower B Column**: Four sliders (defaults: 4.9/3.1/1.5/0.1 cm), prediction result card (Iris Setosa, 99.5%).
5. **Compare Specimens Button**: Centered full-width CTA below the three columns.
6. **Trait Comparison Table**: Full-width bordered table showing all four measurements for both flowers with a difference column.

**Status**: ✅ Implemented (static UI, sliders non-functional, all data hardcoded).

---

### Model Insights (`/insights`) — `src/pages/Insights.jsx`
**Purpose**: Full transparency page. Explains how the model works, displays its performance metrics, shows the confusion matrix, and lists configuration parameters.

**Layout**: Single-column flow with `gap-section-gap` between sections, preceded by a page header.

**Major Sections**:
1. **Header**: "Model Insights" label, gradient headline ("Understanding the Intelligence"), body copy.
2. **How Sylva Makes Decisions**: `glass-card` with KNN explanation paragraph + a five-step horizontal process flow (Measurements → Feature Scaling → Nearest Neighbours → Prediction → Confidence) using `.flow-arrow` CSS connector arrows.
3. **Model Performance**: Four `glass-card` metric cards in a 4-column grid: Accuracy (98.2%), Precision (98.5%), Recall (97.9%), F1 Score (98.2%).
4. **Prediction Breakdown**: `glass-card` containing a 3×3 confusion matrix table (Setosa/Versicolor/Virginica actual vs predicted).
5. **Model Configuration**: Six white bordered config cards in a 3-column grid: Algorithm (Custom KNN), K Value (5), Dataset (Iris Dataset), Train/Test Split (80/20), Training Samples (120), Testing Samples (30).
6. **Why You Can Trust Sylva**: Four icon + heading + description trust pillars in a 2-column grid.
7. **Final CTA**: `glass-card` with "Designed for Understanding" heading and "Return to Analysis Studio" button.

**Status**: ✅ Implemented (all data is currently hardcoded/static).

---

## 9. Design System

### Global Utility Classes (from `src/index.css`)

| Class | Purpose |
|---|---|
| `.glass-card` | Heavy glassmorphism — primary card style |
| `.glass-panel` | Light glassmorphism — nested/secondary panels |
| `.aurora-glow` | Background blur orb effect (fixed position) |
| `.ambient-shadow` | Soft 40px ambient box shadow |
| `.text-gradient` | Blue gradient text effect (headline use) |
| `.flow-arrow` | Horizontal connector arrow (::after pseudo-element) |
| `.ai-step-line` | Vertical timeline connector line |
| `.animate-float` | Floating up-down keyframe animation |
| `.custom-scrollbar` | Styled thin scrollbar (4px, transparent track) |

### Range Slider Overrides
Global `input[type=range]` styles in `@layer utilities` override browser defaults:
- `-webkit-appearance: none`
- Custom thumb: 20px circle, primary color, 2px glow shadow, hover scale 1.1
- Custom track: 4px height, surface-variant color, 2px radius
- Focus track: primary-fixed-dim color

### Gradient Patterns
- **Hero display text**: `linear-gradient(135deg, #030611 0%, #0099FF 100%)` via `.text-gradient`
- **CTA panel background**: `bg-gradient-to-br from-primary via-primary-container to-primary-fixed`
- **Insights headline gradient**: `bg-gradient-to-r from-[#002D54] to-[#0099FF] bg-clip-text text-transparent` (inline)
- **How It Works connector**: `bg-gradient-to-r from-aurora-blue/0 via-outline-variant/30 to-aurora-blue/0`

### Shadow Patterns
- Large card shadow: `shadow-2xl`
- Ambient: `box-shadow: 0 20px 40px -10px rgba(3,6,17,0.04)` (`.ambient-shadow`)
- Glass card: dual shadow in `.glass-card` definition
- Compare center column: `shadow-[0_12px_40px_rgb(0,0,0,0.06)]`
- CTA panel: `shadow-2xl`

### Responsive Philosophy
- Mobile-first breakpoints for layout collapse: `md:grid-cols-*` and `lg:grid-cols-*`
- Navigation links hide on mobile: `hidden md:flex`
- Paddings switch between `px-margin-mobile` and `md:px-margin-desktop`
- No custom breakpoints beyond Tailwind defaults (`sm`, `md`, `lg`, `xl`)

---

## 10. Important Architectural Decisions

The following decisions have been finalized and must not be reversed without explicit instruction:

1. **Entirely client-side**: Sylva has no backend, no server, no database, and no API. The entire application runs in the browser. This is intentional.

2. **Tailwind CSS v3**: The project was intentionally downgraded from v4 (which Vite installed by default) to v3.4.x because v4 removed the PostCSS plugin. Do not upgrade to v4.

3. **React Context instead of prop drilling**: `ModelContext` is the chosen state management approach. Do not introduce Redux, Zustand, Recoil, or any other state library.

4. **UI extracted into reusable components**: Do not write inline one-off components inside pages. If a visual element is used more than once, it belongs in `src/components/ui/`.

5. **Stitch design is the visual source of truth**: The React implementation must match the Stitch design, not the other way around. If there is a conflict, the Stitch design wins.

6. **ML engine is completely separate from React components**: When the KNN engine is built, it will be a pure JavaScript module (or set of modules) in a separate folder (e.g., `src/ml/`). React components will call it and receive results — they will not contain any ML logic themselves.

7. **Separation of concerns is mandatory**: UI = React components. State = ModelContext. Logic = future ml/ modules. These three layers must never merge.

8. **Google Fonts for typography**: The three font families (Hanken Grotesk, Inter, JetBrains Mono) are loaded from Google Fonts. Do not replace them with system fonts or other typefaces.

---

## 11. Project Constraints

Future agents must follow these rules unconditionally:

- ❌ **Never redesign the UI** without explicit written instruction from the project owner.
- ❌ **Never modify layout, spacing, typography, colors, border radius, shadows, or section order** without a specific fidelity fix instruction.
- ❌ **Never add new sections or pages** that are not in the Stitch design.
- ❌ **Never remove existing sections** from any page.
- ❌ **Never mix ML logic inside React components**.
- ❌ **Never introduce new dependencies** (npm packages) without explicit approval.
- ❌ **Never duplicate reusable components** — always check `src/components/` first.
- ❌ **Never break the existing folder structure** — new files go in the appropriate existing folder.
- ❌ **Never upgrade Tailwind to v4** — it breaks the PostCSS integration.
- ❌ **Never use inline styles** for values that are already defined as CSS variables or Tailwind tokens.
- ✅ **Always use named design tokens** (`text-primary`, `bg-aurora-blue`, `px-margin-desktop`) instead of hardcoded hex values or pixel values.
- ✅ **Always wrap pages in `PageContainer`** to get the Navbar, Footer, and aurora background.
- ✅ **Always test the build** (`npm run build`) after making changes to confirm there are no compilation errors.
- ✅ **Preserve naming conventions**: PascalCase for components, camelCase for functions and variables, kebab-case for CSS classes.

---

## 12. Repository Structure — Folder Purpose Reference

| Path | Purpose |
|---|---|
| `index.html` | Vite HTML entry point. Contains the `#root` div and the main.jsx script tag. |
| `src/main.jsx` | React root. Mounts `<App />` into `#root`. Imports global `index.css`. |
| `src/App.jsx` | Router setup. Wraps everything in `ModelProvider`. Defines all routes. |
| `src/index.css` | **The design system.** All CSS variables, global utilities, glass effects, slider overrides. |
| `src/App.css` | Legacy Vite template CSS. Generally unused. Do not rely on it. |
| `src/context/` | React Context providers. Currently only `ModelContext.jsx`. |
| `src/components/layout/` | Full-page structural components: Navbar, Footer, PageContainer. |
| `src/components/ui/` | Reusable primitive UI components: Button, Card, Badge, Slider, MetricCard. |
| `src/pages/` | One file per route. Each page uses `PageContainer` as its root. |
| `src/assets/` | Static assets imported by React components (images, SVGs). |
| `public/` | Static files served directly (favicon, etc.). |
| `dist/` | Production build output from `npm run build`. Git-ignored. |
| `tailwind.config.js` | Tailwind theme extension mapping tokens to CSS variables. |
| `postcss.config.js` | PostCSS pipeline: `tailwindcss` + `autoprefixer`. |
| `vite.config.js` | Minimal Vite config with the React plugin. No aliases defined. |
| `package.json` | Dependencies, devDependencies, and npm scripts. |

---

## 13. Coding Standards

### Naming Conventions
- **Components**: PascalCase (`Button`, `MetricCard`, `PageContainer`)
- **Files**: Match the component name exactly (`Button.jsx`, `MetricCard.jsx`)
- **Functions/variables**: camelCase (`getLinkClass`, `sliderValues`)
- **CSS classes**: kebab-case (`glass-card`, `aurora-glow`, `ambient-shadow`)
- **CSS variables**: `--color-*`, `--spacing-*`, `--radius-*` prefixes
- **Context hooks**: `use` prefix (`useModel`)

### Component Conventions
- Every component is a named arrow function exported as default
- Props are destructured in the function signature
- Spread `...props` is used on the root element where appropriate (for `className`, `onClick`, etc.)
- Components receive no business logic — they receive data as props and render it
- All components return a single root JSX element

### Styling Conventions
- Use Tailwind utility classes as the primary styling method
- Use global CSS classes (`.glass-card`, `.glass-panel`, etc.) for complex composite styles
- Use inline `style` props **only** for values that cannot be expressed as Tailwind classes (e.g., exact `accentColor` on range inputs)
- Never write `<style>` tags inside component files
- Class names should be grouped logically: layout → spacing → color → typography → interaction

### Separation of UI and Logic
- Pages and components render data — they do not compute data
- `ModelContext` holds state — it does not compute predictions
- ML modules (future) compute results — they do not render anything
- Event handlers in components are stubs (e.g., `onClick={handleRunPrediction}`) — the actual logic lives outside

### Readability Expectations
- Each component file should have a single responsibility
- JSX should be indented consistently (2 spaces)
- Comments mark major sections within page files (e.g., `{/* Hero Section */}`)
- No commented-out dead code should be left in production files

---

## 14. Completed Milestones

| Milestone | Status |
|---|---|
| UI finalized in Google Stitch (all 4 screens) | ✅ Complete |
| Stitch HTML exports saved as scratch reference files | ✅ Complete |
| Vite + React project initialized | ✅ Complete |
| Tailwind CSS v3 installed and configured | ✅ Complete |
| CSS design tokens established in `index.css` | ✅ Complete |
| Tailwind config mapped to CSS variables | ✅ Complete |
| react-router-dom installed and routing wired | ✅ Complete |
| `ModelContext` shell created | ✅ Complete |
| `PageContainer` layout component created | ✅ Complete |
| `Navbar` component created with active route detection | ✅ Complete |
| `Footer` component created | ✅ Complete |
| `Button` UI component created (4 variants) | ✅ Complete |
| `Card` UI component created (4 variants) | ✅ Complete |
| `Badge` UI component created (5 color options) | ✅ Complete |
| `Slider` UI component created | ✅ Complete |
| `MetricCard` UI component created | ✅ Complete |
| `Landing.jsx` page implemented | ✅ Complete |
| `Analysis.jsx` page implemented | ✅ Complete |
| `Compare.jsx` page implemented | ✅ Complete |
| `Insights.jsx` page implemented | ✅ Complete |
| Production build verified (`npm run build` passes) | ✅ Complete |

---

## 15. Known Issues

1. **Landing page CTA gradient contrast**: The Final CTA section (`py-section-gap` at the bottom of `Landing.jsx`) uses a `bg-gradient-to-br from-primary via-primary-container to-primary-fixed` gradient. The `--color-primary-container` resolves to `#1a1f2b` (very dark navy), and `--color-primary-fixed` resolves to `#dee2f3` (light lavender). The gradient endpoint causes the right/bottom portion of the panel to become very light, washing out the white text. This has been partially investigated and the `via-primary-container` stop has been retained, but full visual fidelity with the Stitch design has not yet been confirmed in a live browser screenshot audit.

2. **Sliders are non-functional**: All range inputs across Analysis and Compare pages use `defaultValue` (uncontrolled) and do not write back to `ModelContext`. The displayed values (e.g., "5.1 cm") are static text, not reactive to slider position.

3. **Predictions are hardcoded**: All species labels, confidence percentages, and probability distributions shown across all pages are static placeholder values. No ML engine is connected.

4. **Natural-language explanations are static**: The "AI Botanical Analyst" text in `Analysis.jsx` is hardcoded prose. It does not change based on input values.

5. **`ModelContext` is not consumed by any page**: The context exists but no page currently reads from or writes to it.

6. **`App.css` is unused but present**: The default Vite template `App.css` remains in the project. It has no effect on current styles but may cause confusion.

7. **No 404 / Not Found route**: There is no catch-all route. Navigating to an undefined path will produce a blank page.

8. **Species colors are placeholders**: `--color-setosa`, `--color-versicolor`, `--color-virginica` are defined but not yet used in any visualization component (charts, graphs, etc. do not yet exist).

---

## 16. Agent Instructions

> **Read this entire document before touching any file.**

### Before Making Any Change
1. Re-read this `AGENTS.md` to refresh your understanding of the architecture.
2. Identify which layer your change belongs to: UI (components/pages), State (context), or Logic (future ml/ modules).
3. Check `src/components/` to see if a reusable component already exists for what you need.
4. Check the Stitch scratch HTML files at `C:\Users\hp\.gemini\antigravity-ide\brain\93eb08ba-33e5-4629-bf01-abd65d8462cd\scratch\` before making any UI change.

### Visual Fidelity Fixes
- The Stitch design is always right. If something looks different, fix the implementation.
- Do not "improve" a section while fixing a bug — only correct the specific issue.
- After fixing, run `npm run build` to confirm the fix compiles.

### Implementing New Features
- UI features: Add to existing pages or create new components in the right folder.
- ML features: Create a new `src/ml/` directory. Never put ML logic in components or context.
- State connections: Wire existing `ModelContext` setters to the appropriate trigger (e.g., "Run Prediction" button) and readers to the display components.

### Incremental Changes
- Make one logical change at a time.
- Do not refactor the entire codebase as part of a bug fix.
- Do not rename components, folders, or CSS variables without explicit instruction.
- Do not reformat files that you are not otherwise modifying.

### Respect Completed Decisions
The following are not up for debate unless the project owner says so:
- Tailwind v3 (not v4)
- No backend
- React Context (not Redux/Zustand)
- Stitch design as the locked source of truth
- Four-page routing structure
- Current component hierarchy and folder layout

### Testing
After any code change:
```bash
npm run build   # Must succeed with 0 errors
npm run dev     # Start dev server and visually verify the affected page
```

---

*This document was generated after a full audit of the Sylva Project repository as of Phase 2A completion. It should be updated whenever a new phase is completed or a major architectural decision is made.*
