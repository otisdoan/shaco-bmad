---

## Information Architecture (IA)

### Site Map / Screen Inventory

```mermaid
graph TD
    A[Homepage] --> B[Browse Products]
    A --> C[Search]
    A --> D[Account]
    A --> E[Cart]
    
    B --> F[Category Page]
    B --> G[Product Detail]
    
    F --> G
    C --> G
    
    G --> H[Add to Cart]
    H --> E
    
    E --> I[Checkout - Login]
    I --> J[Checkout - Shipping]
    J --> K[Checkout - Payment]
    K --> L[Order Confirmation]
    
    D --> M[Profile]
    D --> N[Orders]
    D --> O[Addresses]
    D --> P[Student Verification]
    
    M --> Q[Edit Profile]
    N --> R[Order Details]
    O --> S[Add/Edit Address]
    P --> T[Verify Status]
    
    U[Admin Panel] --> V[Products]
    U --> W[Orders]
    U --> X[Analytics]
    
    V --> Y[Add Product]
    V --> Z[Edit Product]
    
    W --> AA[Process Order]
    W --> AB[Update Status]
```

### Navigation Structure

**Primary Navigation:**
- Home (logo/brand)
- Browse (category dropdown: Men, Women, Accessories, Sale)
- Search (magnifying glass icon)
- Account (user icon, changes to profile photo when logged in)
- Cart (cart icon with item count badge)

**Mobile Navigation:**
- Hamburger menu for categories
- Bottom navigation bar with: Home, Browse, Search, Cart, Account
- Sticky bottom nav remains visible while scrolling

**Secondary Navigation:**
- Breadcrumb trail on product/category pages
- Related products section on product detail pages
- "Recently viewed" in account section
- Quick links in footer (About, Help, Returns, Contact)

**Footer Navigation:**
- Company info (About Shoca, Careers, Press)
- Help Center (FAQ, Shipping, Returns, Size Guide)
- Student Resources (Verification, Discounts, Referral Program)
- Legal (Privacy Policy, Terms of Service, Accessibility)
- Social media links

---

## User Flows

### Core User Flows

#### Flow 1: First-Time Visitor Product Discovery

1. Land on homepage → See featured categories and deals
2. Browse category → Filter by size/price/color
3. View product → Read description and reviews
4. Select size → Add to cart
5. Continue shopping OR proceed to checkout
6. **At Checkout:** Create account → Verify student status → Complete purchase

#### Flow 2: Return Customer Quick Purchase

1. Log in → See personalized recommendations
2. Search for specific item OR browse saved favorites
3. View product → Already knows size/quality
4. Add to cart → Proceed directly to checkout
5. Use saved shipping address and payment method
6. Confirm order in 2 clicks

#### Flow 3: Mobile On-the-Go Shopping

1. Receive push notification about sale
2. Open app → Browse sale section
3. Quick add to cart (saves size preference)
4. Checkout with Apple Pay/Google Pay
5. Receive order confirmation instantly
6. Track order on mobile

#### Flow 4: Student Verification & Discount Access

1. Create account with personal email
2. Browse products → See non-student pricing
3. Click "Student? Verify for 15% off"
4. Submit .edu email address
5. Verify email link → Student badge appears
6. Prices update automatically across site

### Critical User Journeys

**Happy Path:** Browse → Find Product → Review → Add to Cart → Checkout → Purchase

- Time to complete: 3-5 minutes
- Friction points to minimize: Login requirement, address entry, payment entry

**Return/Exchange Flow:**

1. View order history
2. Select order → Click "Return/Exchange"
3. Select items → Choose reason → Upload photo (optional)
4. Get return label → Track return status
5. Receive refund or exchange processed

---

## Wireframes and Key Screens

### Homepage Wireframe

**Layout Structure:**

- **Header (Sticky):** Logo, Search bar, Account, Cart
- **Hero Section:** Large image banner with promotional text (e.g., "New Student Collection - 20% Off")
- **Featured Categories:** 4-6 category tiles (Men, Women, Shoes, Accessories)
- **Deal of the Week:** Prominent promotional banner
- **Trending Now:** Scrollable product carousel (8-12 items)
- **New Arrivals:** Grid of 12 product tiles
- **Student Section:** "Verified Student? Get Exclusive Deals" CTA
- **Footer:** Links, social media, newsletter signup

**Mobile Considerations:**

- Stack layout vertically
- Larger touch targets (min 44x44px)
- Sticky bottom navigation
- Pull-to-refresh functionality
- Infinite scroll for product grids

### Product List/Category Page

**Layout Structure:**

- **Header:** Breadcrumb, filter button, sort dropdown
- **Sidebar (Desktop):** Filters (Category, Size, Color, Price, Brand)
- **Product Grid:** 3 columns (desktop), 2 columns (tablet), 1 column (mobile)
- **Product Card:** Image, name, price, quick view button
- **Pagination:** Load more button (mobile), numbered pages (desktop)
- **Sticky Footer:** Shows number of items and "Compare" option

**Interaction Details:**

- Hover on product card → Show multiple images
- Click product → Navigate to detail page
- Click heart icon → Save to wishlist (requires login)
- Long press (mobile) → Quick actions menu (share, add to cart)

### Product Detail Page

**Layout Structure:**

- **Image Gallery (Left/Top):**
  - Main large image
  - Thumbnail navigation below/side
  - Zoom on hover (desktop)
- **Product Info (Right/Bottom):**
  - Product name
  - Price with student discount badge
  - Rating and review count
  - Size selector (S, M, L, XL) with stock status
  - Quantity selector
  - Add to cart button (prominent, large)
  - Size guide link
  - Free shipping indicator
- **Tabs:**
  - Description & Materials
  - Size & Fit Guide
  - Customer Reviews (with filters)
  - Shipping & Returns
- **Related Products:** Carousel below tabs

**Mobile Optimizations:**

- Image carousel swipeable
- Size selector uses large touch-friendly buttons
- Add to cart button is sticky at bottom
- Reviews are expandable/collapsible
- One-hand operation friendly

### Shopping Cart Page

**Layout Structure:**

- **Cart Items:** Each item shows:
  - Thumbnail image
  - Product name and size
  - Quantity selector (with remove option)
  - Price and line total
  - Remove button
- **Order Summary:**
  - Subtotal
  - Shipping (or free shipping indicator)
  - Estimated tax
  - **Total (prominent)**
  - Student discount applied badge
- **Checkout Button:** Large, prominent, follows user's eye movement
- **Continue Shopping Link:** Secondary action
- **Recommended Items:** "You might also like" section

### Checkout Flow

#### Step 1: Shipping Information

- Header: "Secure Checkout" with SSL badge
- Progress indicator: Step 1 of 3
- Form fields:
  - Full name
  - Email
  - Phone number
  - Shipping address (with autocomplete)
  - Save address for future (checkbox)
- Delivery method selection:
  - Standard (3-5 days) - $5
  - Express (1-2 days) - $15
  - Free shipping for orders over $75
- Continue button

#### Step 2: Payment Method

- Progress indicator: Step 2 of 3
- Saved cards (if any) with option to use or add new
- Payment options:
  - Credit/Debit Card (Stripe Elements)
  - PayPal
  - Apple Pay / Google Pay (mobile)
- Billing address (same as shipping checkbox)
- Secure payment badge and trust indicators

#### Step 3: Review & Confirm

- Progress indicator: Step 3 of 3
- Order summary (items, quantities, totals)
- Shipping address confirmation
- Payment method confirmation
- Terms and conditions checkbox
- **Place Order button** (primary, large)
- Confidence indicators: "Secure Checkout" badge, money-back guarantee

---

## Visual Design Guidelines

### Color Palette

**Primary Colors:**

- **Brand Purple:** #6366F1 (Primary CTA, buttons, links)
- **Accent Orange:** #F97316 (Special deals, badges, highlights)
- **Success Green:** #10B981 (Confirmation, success states)

**Neutral Colors:**

- **Background:** #FFFFFF (main), #F9FAFB (alternate sections)
- **Text Primary:** #111827 (headings, body text)
- **Text Secondary:** #6B7280 (supporting text, labels)
- **Border:** #E5E7EB (dividers, card borders)
- **Error:** #EF4444 (error states, validation)

**Student Badge Colors:**

- **Verified Student:** #8B5CF6 (purple gradient)
- **Savings Indicator:** #F59E0B (amber for discount badges)

### Typography

**Font Family:**

- **Heading Font:** Inter or Poppins (modern, friendly)
- **Body Font:** Inter (clean, readable)
- **Fallback:** System UI fonts (San Francisco, Segoe UI, Roboto)

**Font Sizes (Mobile First):**

- H1: 28px/32px (Hero headlines)
- H2: 24px/28px (Section titles)
- H3: 20px/24px (Subsection titles)
- Body: 16px/24px (Main content)
- Small: 14px/20px (Supporting text, labels)
- Tiny: 12px/16px (Captions, badges)

### Spacing System

**8px Base Unit:**

- 8px: Tight spacing (related elements)
- 16px: Default spacing (sections, cards)
- 24px: Comfortable spacing (major sections)
- 32px: Large spacing (hero sections)
- 48px: Extra large (page breaks)

### Component Patterns

**Buttons:**

- Primary: Full width (mobile), auto width (desktop)
- Height: 44px minimum (mobile-friendly)
- Padding: 12px 24px
- Border radius: 6px (modern, friendly)
- States: Default, Hover, Active, Disabled

**Cards:**

- Background: White
- Shadow: Subtle elevation (0px 1px 3px rgba(0,0,0,0.1))
- Border radius: 8px
- Padding: 16px
- Hover effect: Slight lift (shadow increase)

**Input Fields:**

- Height: 44px
- Border: 1px solid #E5E7EB
- Border radius: 6px
- Focus state: Blue border (#6366F1)
- Error state: Red border with error message below
- Labels above inputs

### Icons & Imagery

**Icon Style:**

- Line icons (1.5-2px stroke)
- Consistent weight
- 24x24px default size
- Supporting SF Symbols (iOS), Material Icons (Android)

**Product Images:**

- 16:9 aspect ratio for cards
- 1:1 aspect ratio for detail pages
- Lazy loading for performance
- Placeholder: Gradient background
- Multiple views (front, back, detail shots)

### Accessibility Guidelines

- **Color Contrast:** All text meets WCAG AA standards (4.5:1 for normal text, 3:1 for large text)
- **Touch Targets:** Minimum 44x44px for all interactive elements
- **Keyboard Navigation:** Full keyboard accessibility with visible focus states
- **Screen Readers:** Semantic HTML, ARIA labels where needed
- **Alt Text:** All images have descriptive alt text

---

## Responsive Breakpoints

- **Mobile:** 320px - 767px (primary focus)
- **Tablet:** 768px - 1023px
- **Desktop:** 1024px - 1439px
- **Large Desktop:** 1440px+

**Mobile-First Approach:**

- Design starts with mobile layout
- Progressive enhancement for larger screens
- Touch-optimized interactions throughout
- Single column layout for mobile

---

## Interactive Elements & Animations

### Micro-interactions

- **Button Press:** Subtle press animation (scale to 0.98)
- **Add to Cart:** Item slides into cart icon with success checkmark
- **Loading States:** Skeleton screens for content loading
- **Form Validation:** Real-time inline validation with helpful messages
- **Success States:** Green checkmark animation for completed actions

### Transitions

- **Page Transitions:** Smooth fade (150ms ease-out)
- **Modal Overlays:** Slide up from bottom (mobile), fade in center (desktop)
- **Tab Switching:** Content fade transition (200ms)
- **Image Galleries:** Smooth swipe/fade transitions

### Performance Considerations

- **Image Optimization:** WebP format with fallbacks, lazy loading
- **Animation Performance:** Use transform and opacity (GPU-accelerated)
- **Reduce Motion:** Respect prefers-reduced-motion user setting
- **Load Time:** Progressive loading, show content above the fold first

---

## Mobile-Specific Considerations

### Touch Interactions

- **Swipe Gestures:**
  - Left/right on product images (gallery)
  - Swipe to add to cart (experimental)
  - Pull to refresh on category pages
- **Long Press:** Quick actions menu (share, add to wishlist)
- **Pinch to Zoom:** Product detail images

### Mobile Performance

- **Data Usage:** Optimize images to reduce data consumption
- **Offline Support:** Cache product data for offline browsing
- **Fast Checkout:** Apple Pay/Google Pay integration
- **Push Notifications:** Order updates, sale alerts

### Mobile Testing

- Test on actual devices, not just simulators
- Test on slow 3G networks
- Test one-handed operation
- Test with different screen sizes (iPhone SE to large Android)

---
