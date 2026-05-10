# Realtors360 - Route Structure & Navigation Guide

## Complete Route Map

### Public Routes

#### 1. Homepage (`/`)
- **File**: `/app/page.tsx`
- **Purpose**: Main landing page showcasing Realtors360 services
- **Sections**:
  - Hero section with Mumbai luxury imagery
  - About section with company credentials
  - Services overview (expandable)
  - Featured properties showcase
  - Client testimonials
  - Call-to-action section
- **Navigation**: Accessible from logo click or "Home" nav link

#### 2. About (`/about`)
- **File**: `/app/about/page.tsx`
- **Purpose**: Company story, expertise, and credibility
- **Sections**:
  - Hero banner
  - Company story with image
  - Mission and vision statements
  - Why choose us credentials
  - Trust badges
  - CTA button to consultation
- **Navigation**: "About" link in navbar
- **Keywords**: Company information, experience, credentials

#### 3. Services (`/services`)
- **File**: `/app/services/page.tsx`
- **Purpose**: Comprehensive service showcase
- **Services Listed** (9 total):
  - **Residential**: Residential Leasing & Selling, Interior Fit-out Management
  - **Commercial**: Commercial Leasing & Selling, Project Management
  - **Property Management**: Facility Management, Snagging Management, Digital Marketing
  - **Consulting**: Property Consulting, Architecture & Design, Consulting Services
- **Layout**: Premium cards with hover effects and descriptions
- **Navigation**: "Services" link in navbar
- **Keywords**: Services, property management, consulting, residential, commercial

#### 4. Brokerage (`/brokerage`)
- **File**: `/app/brokerage/page.tsx`
- **Purpose**: Professional legal and compliance information
- **Content**: 
  - Services overview
  - Professional standards & RERA compliance
  - Terms & conditions
  - Liability & disclaimers
  - Transaction safety
  - Confidentiality policies
- **Tone**: Professional, legal, informative
- **Navigation**: "Brokerage" link in navbar
- **Keywords**: Brokerage terms, legal information, professional standards

#### 5. Contact (`/contact`)
- **File**: `/app/contact/page.tsx`
- **Purpose**: Lead generation and direct contact
- **Elements**:
  - Contact information cards
  - Premium contact form
  - Benefits highlights
  - FAQ section
  - Multiple CTA buttons
  - Service areas information
- **Form Fields**: Name, Email, Phone, Subject, Message
- **API Integration**: Connects to `/api/contact` route
- **Navigation**: "Contact" link in navbar, "Consult Now" button
- **Keywords**: Contact, consultation, inquiry, property consultation

### API Routes

#### Contact Form API (`/api/contact`)
- **File**: `/app/api/contact/route.ts`
- **Method**: POST
- **Purpose**: Receives contact form submissions
- **Request Body**:
  ```json
  {
    "name": "string",
    "email": "string",
    "phone": "string",
    "subject": "string",
    "message": "string"
  }
  ```
- **Response**: Success message or error
- **Status**: Currently logs to console; ready for email/database integration

## Navigation Structure

### Header Navigation Bar
```
Realtors360 (Logo) → /
├─ Home → /
├─ About → /about
├─ Services → /services
├─ Brokerage → /brokerage
├─ Contact → /contact
├─ Phone Icon → tel:+919004155545
└─ Consult Now Button → /contact
```

### Floating Action Buttons (Always Visible)
```
WhatsApp Button → https://wa.me/919004155545
Call Button → tel:+919004155545
```

### Internal Links Throughout Pages

**Homepage**:
- "Learn More About Us" → /about
- "View All Services" → /services
- "Schedule a Consultation" → /contact

**About Page**:
- "Learn More About Us" button → /about (CTA)
- "Ready to Work Together?" → /contact

**Services Page**:
- "Learn More" on each service → /contact
- "Schedule a Free Consultation" → /contact
- "View All Services" → /services

**Brokerage Page**:
- "Start Your Consultation" → /contact

**Contact Page**:
- Phone link → tel:+919004155545
- WhatsApp link → https://wa.me/919004155545
- Email link → mailto:info@realtors360.in

## Metadata Strategy

Each page has unique SEO metadata:

### `/` - Homepage
- **Title**: Realtors360 - Premium Real Estate Consulting in Mumbai
- **Description**: Discover premium real estate opportunities in Mumbai, Thane, Navi Mumbai & Panvel...
- **Keywords**: real estate Mumbai, property consultant, residential properties, commercial leasing...

### `/about` - About Page
- **Title**: About Realtors360 - Premium Real Estate Consultancy in Mumbai
- **Description**: Learn about Realtors360, a trusted real estate consulting firm serving Mumbai...
- **Keywords**: about realtors360, real estate consultancy, Mumbai property experts...

### `/services` - Services Page
- **Title**: Services - Realtors360 Real Estate Consulting
- **Description**: Comprehensive real estate services including residential leasing...
- **Keywords**: real estate services, property consulting, commercial leasing...

### `/brokerage` - Brokerage Page
- **Title**: Brokerage Information - Realtors360
- **Description**: Important brokerage terms, conditions, and professional guidelines...
- **Keywords**: brokerage terms, real estate conditions, professional guidelines...

### `/contact` - Contact Page
- **Title**: Contact Realtors360 - Get Professional Real Estate Consultation
- **Description**: Contact Realtors360 for premium real estate consulting in Mumbai...
- **Keywords**: contact realtors360, real estate consultation, property inquiry...

## Active Link Styling

The navbar uses `usePathname()` to highlight the current page:
- Active links: Primary color background with text-primary color
- Inactive links: Muted text with hover effects

Example:
```
When on /services:
  Home ❌ (inactive)
  About ❌ (inactive)
  Services ✓ (active, highlighted)
  Brokerage ❌ (inactive)
  Contact ❌ (inactive)
```

## Mobile Navigation

On screens smaller than `md` (768px):
- Logo visible
- Hamburger menu icon
- Phone and Consult button icons
- When opened, shows full menu with all routes
- Same styling as active states
- Auto-closes on navigation

## Deep Linking

Users can link directly to any page:
- `https://realtors360.in/` → Homepage
- `https://realtors360.in/about` → About
- `https://realtors360.in/services` → Services
- `https://realtors360.in/brokerage` → Brokerage Info
- `https://realtors360.in/contact` → Contact

## URL Structure Best Practices

- **Clean**: No query parameters for main navigation
- **Semantic**: Route names match content clearly
- **SEO-friendly**: Keyword-rich URLs
- **Memorable**: Simple, pronunciation-friendly URLs
- **Mobile-friendly**: Work seamlessly on all devices

## Future Enhancements

Potential routes to add:
- `/portfolio` - Showcase completed projects
- `/blog` - Real estate market insights
- `/careers` - Job opportunities
- `/testimonials` - Client success stories
- `/faq` - Frequently asked questions
- `/legal/privacy` - Privacy policy
- `/legal/terms` - Terms of service
- `/press` - Press releases

## Implementation Notes

- All routes use Next.js App Router
- Server-side rendering (SSR) ready
- Static pre-rendering for better performance
- Route-based metadata for SEO
- Proper link components for client-side navigation
- Semantic redirects and error handling
