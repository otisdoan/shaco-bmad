## User Stories

### Epic 1: User Authentication and Onboarding

**Story 1.1 - User Registration**

- **As a** new user, **I want to** create an account with my email and password **so that** I can access exclusive student pricing and track my orders
- **Acceptance Criteria:**
  - User can enter email, password, and confirm password
  - Email format validation and password strength requirements (8+ chars, 1 uppercase, 1 number)
  - User receives email verification link after registration
  - Account is created only after email verification

**Story 1.2 - Student Verification**

- **As a** university student, **I want to** verify my student status with my .edu email **so that** I can access exclusive student pricing
- **Acceptance Criteria:**
  - User can submit university email address for verification
  - System validates email domain against approved university domains
  - User receives verification email with unique link
  - Student badge appears on profile after successful verification
  - Prices update to student pricing across site

**Story 1.3 - User Login**

- **As a** registered user, **I want to** log in with my credentials **so that** I can access my account and saved information
- **Acceptance Criteria:**
  - User can log in with email and password
  - Failed login attempts are tracked (max 5 attempts)
  - User is redirected to intended page after successful login
  - Session persists across browser sessions (remember me option)
  - Invalid credentials show appropriate error message

**Story 1.4 - Password Reset**

- **As a** user, **I want to** reset my forgotten password **so that** I can regain access to my account
- **Acceptance Criteria:**
  - User can request password reset via email
  - Password reset link expires after 24 hours
  - User can set new password with confirmation
  - System logs password change for security

### Epic 2: Product Discovery and Browsing

**Story 2.1 - Browse Products by Category**

- **As a** shopper, **I want to** browse products organized by categories **so that** I can quickly find items I'm interested in
- **Acceptance Criteria:**
  - Product categories are displayed in main navigation
  - User can click category to see all products in that category
  - Products display with image, name, and price
  - Pagination shows 24 products per page
  - Category breadcrumb navigation is available

**Story 2.2 - Search Products**

- **As a** shopper, **I want to** search for products using keywords **so that** I can quickly find specific items
- **Acceptance Criteria:**
  - Search bar is accessible from every page
  - Search results are displayed within 1 second
  - Search includes product name, description, and category
  - No results message suggests related searches
  - Recent searches are saved for quick access

**Story 2.3 - Filter and Sort Products**

- **As a** shopper, **I want to** filter and sort products **so that** I can find exactly what I'm looking for
- **Acceptance Criteria:**
  - User can filter by category, size, color, and price range
  - User can sort by price (low-high, high-low), newest, popularity
  - Active filters are displayed with option to clear all
  - Product count updates based on active filters
  - Filters persist when navigating pages

### Epic 3: Product Details and Reviews

**Story 3.1 - View Product Details**

- **As a** shopper, **I want to** see detailed information about a product **so that** I can make an informed purchase decision
- **Acceptance Criteria:**
  - Product page shows multiple high-quality images
  - Product name, price, and student discount (if applicable) are displayed
  - Full description, materials, care instructions, and size chart are available
  - Stock availability is clearly shown
  - Size and quantity selectors are present
  - Add to cart button is prominent and functional

**Story 3.2 - Read Product Reviews**

- **As a** shopper, **I want to** read customer reviews **so that** I can learn about product quality and fit
- **Acceptance Criteria:**
  - Average star rating is displayed on product page
  - User can view all reviews for a product
  - Reviews show reviewer name, rating, text, and date
  - User can filter reviews by star rating
  - Most helpful reviews are highlighted

**Story 3.3 - Write Product Review**

- **As a** verified purchaser, **I want to** write a product review **so that** I can share my experience with other shoppers
- **Acceptance Criteria:**
  - Only verified purchasers can write reviews
  - User can rate product 1-5 stars
  - User can write text review (min 20 characters)
  - Review submission requires confirmation
  - Reviews are moderated before being published

### Epic 4: Shopping Cart and Checkout

**Story 4.1 - Add Items to Cart**

- **As a** shopper, **I want to** add products to my cart **so that** I can purchase multiple items together
- **Acceptance Criteria:**
  - User can select size and quantity before adding to cart
  - Out-of-stock items cannot be added to cart
  - Cart icon shows item count
  - Success message confirms item was added
  - Cart total updates immediately

**Story 4.2 - Manage Shopping Cart**

- **As a** shopper, **I want to** manage items in my cart **so that** I can adjust my order before checkout
- **Acceptance Criteria:**
  - User can view all items in cart with images and details
  - User can update quantity of items
  - User can remove items from cart
  - Cart displays subtotal, tax, shipping, and total
  - Cart persists for logged-in users across sessions

**Story 4.3 - Proceed to Checkout**

- **As a** shopper, **I want to** proceed to checkout from my cart **so that** I can complete my purchase
- **Acceptance Criteria:**
  - User must be logged in to checkout
  - Guest checkout option is available
  - Cart items are displayed in checkout
  - User can edit or remove items from checkout page
  - Progress indicator shows checkout steps

**Story 4.4 - Enter Shipping Information**

- **As a** shopper, **I want to** enter my shipping address **so that** my order can be delivered to me
- **Acceptance Criteria:**
  - User can enter new shipping address or select saved address
  - Required fields: street, city, state, postal code, country
  - Address validation checks format and completeness
  - User can save address for future use
  - Multiple addresses can be saved and managed

**Story 4.5 - Select Shipping Method**

- **As a** shopper, **I want to** select shipping speed **so that** I know when my order will arrive
- **Acceptance Criteria:**
  - User can choose from available shipping methods
  - Each method shows cost and estimated delivery time
  - Shipping cost is calculated based on address and method
  - Total price updates when shipping method changes
  - Free shipping threshold is clearly displayed

**Story 4.6 - Process Payment**

- **As a** shopper, **I want to** pay for my order securely **so that** my purchase is completed
- **Acceptance Criteria:**
  - User can choose payment method (credit card or PayPal)
  - Credit card form validates card number, expiry, and CVV
  - Secure payment processing with SSL encryption
  - User can review order summary before final payment
  - Order confirmation is displayed after successful payment
  - Order confirmation email is sent immediately

### Epic 5: Order Management

**Story 5.1 - View Order History**

- **As a** customer, **I want to** view my past orders **so that** I can track my purchases
- **Acceptance Criteria:**
  - All past orders are listed with order number and date
  - Each order shows items, total amount, and status
  - Orders are sorted by date (newest first)
  - User can click order to see full details
  - Orders from last 12 months are visible

**Story 5.2 - View Order Details**

- **As a** customer, **I want to** see detailed information about a specific order **so that** I know what I purchased and when it will arrive
- **Acceptance Criteria:**
  - Order details page shows all items with images
  - Shipping address and method are displayed
  - Payment information is shown
  - Order status is clearly indicated
  - Tracking information is available when order ships
  - Return/exchange options are provided for eligible orders

**Story 5.3 - Track Order Status**

- **As a** customer, **I want to** track my order status **so that** I know when it will arrive
- **Acceptance Criteria:**
  - Order status updates automatically (pending, confirmed, shipped, delivered)
  - Tracking number is provided when order ships
  - Estimated delivery date is shown
  - Email notifications are sent for status changes
  - Tracking link opens shipping carrier's website

### Epic 6: User Profile Management

**Story 6.1 - Edit Profile Information**

- **As a** user, **I want to** edit my profile information **so that** my account details are up to date
- **Acceptance Criteria:**
  - User can update name and email address
  - Email change requires verification
  - Changes are saved immediately
  - Success message confirms changes

**Story 6.2 - Manage Shipping Addresses**

- **As a** user, **I want to** manage my shipping addresses **so that** checkout is faster
- **Acceptance Criteria:**
  - User can add multiple shipping addresses
  - User can edit or delete saved addresses
  - User can set default shipping address
  - Addresses are validated for completeness
