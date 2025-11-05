# iOS Arbitrage App - Design Guidelines

## Design Approach
**Selected System:** Apple Human Interface Guidelines (HIG)
**Rationale:** Native iOS aesthetic for a utility-focused arbitrage tool. Clean, efficient, familiar patterns that prioritize content and usability over decorative elements.

## Core Design Principles
1. **Content-First:** Product listings are the hero - minimize chrome, maximize content visibility
2. **Gesture-Friendly:** Large tap targets (minimum 44x44pt), comfortable thumb zones
3. **Scan-Optimized:** Clear visual hierarchy for rapid information processing
4. **Native Feel:** iOS-standard components, animations, and interactions

## Typography System
**Font Stack:** San Francisco (system-ui, -apple-system)

**Hierarchy:**
- Navigation Title: 34pt, bold (Large Title style)
- Card Title: 17pt, semibold
- Price (Primary): 20pt, bold
- Price (Secondary/Original): 15pt, regular, strikethrough when applicable
- Metadata (time, location): 13pt, regular
- Filter Labels: 15pt, medium
- Button Text: 17pt, semibold

## Layout & Spacing System
**Spacing Scale:** Tailwind units of 2, 3, 4, 6, 8, 12, 16
- Screen padding: px-4 (16pt)
- Card padding: p-4
- Section spacing: space-y-3 or space-y-4
- Filter bar padding: p-3
- Between filters: gap-3

**Safe Areas:** Respect iOS notch and bottom bar (pt-safe, pb-safe implementation)

## Component Library

### Navigation Bar (Top)
- Fixed position with backdrop blur effect
- Large title that collapses on scroll
- Search icon button (top-right)
- Height: 96pt (expanded), 56pt (collapsed)

### Filter Bar
- Sticky below navigation
- Horizontal scroll for filter chips
- Search input (rounded-full, expandable on tap)
- Sort dropdown (iOS-style sheet picker)
- Clear visual separation from content

### Post Card
**Structure:**
- Product image (aspect-ratio 4:3, rounded-lg, object-cover)
- Title (2 lines max, truncate)
- Price display (prominent, with link icon)
- Metadata row (time posted, location if available)
- External link button (chevron.right icon)

**Layout:** 
- Single column feed on mobile
- 2-column grid on tablet (md:grid-cols-2)
- Cards with subtle shadow, rounded-xl, full-bleed images

### Price Display Component
- Primary price: Large, bold
- Link icon: Inline with price, tap target extends
- "View Post" as secondary action below

### Empty States
- Icon illustration (search or inbox style)
- Short message: "No posts found"
- Action suggestion: "Try adjusting filters"

### Pull-to-Refresh
- iOS-standard loading spinner at top
- Haptic feedback simulation (visual cues)

## Interaction Patterns

### Search & Filter Flow
1. Tap search icon → Input expands full-width
2. Type keywords → Real-time filtering
3. Tap sort → Bottom sheet appears with options
4. Selection updates feed instantly

### Post Interaction
- Tap card → Opens detail view (modal/sheet)
- Tap price/link icon → Opens external post (new tab)
- Swipe gestures for bookmarking (optional enhancement)

## Screen States

### Loading
- Skeleton cards (shimmer animation)
- 3-4 placeholder cards visible

### Error
- Inline error message below filters
- Retry button centered

### Success
- Infinite scroll with "Load More" trigger
- Badge count: "24 new posts" at top when fresh data available

## Images
**Product Images:**
- Essential for each post card
- Display actual arbitrage product photos
- Aspect ratio: 4:3 (standard product photography)
- Position: Top of each card, full-width
- Fallback: Placeholder with product icon if image unavailable

No hero image needed - this is a functional feed interface, not a landing page.

## Responsive Behavior
- **Mobile (base):** Single column, full-width cards
- **Tablet (md:):** 2-column grid, max-w-4xl container
- **Desktop (lg:):** 2-column maintained, max-w-5xl, centered

## Performance Considerations
- Lazy load images below fold
- Virtual scrolling for 100+ posts
- Debounced search input (300ms)

## Accessibility
- VoiceOver-friendly labels on all interactive elements
- Sufficient contrast for all text (WCAG AA minimum)
- Focus indicators on keyboard navigation
- Semantic HTML (article, section, button elements)