# Premium Properties - Real Estate Landing Page

A modern, responsive real estate landing page built with Next.js, TypeScript, and Tailwind CSS. This template is designed to be easily customizable for any real estate business.

## Features

### Public Website
- **Hero Section** - Eye-catching hero with stats and call-to-action
- **Properties Listing** - Filterable grid of properties (For Sale / For Rent)
- **Property Details** - Detailed view with image gallery, features, and contact options
- **Services Section** - Showcase your real estate services
- **Contact Form** - Allow visitors to send inquiries
- **WhatsApp Button** - Floating WhatsApp button for instant contact
- **Social Media Links** - Instagram and Facebook integration
- **Fully Responsive** - Works on all devices

### Admin Dashboard
- **Secure Login** - Protected admin area
- **Property Management** - Add, edit, and delete properties
- **Status Management** - Mark properties as Available, Sold, Rented, or Pending
- **Media Management** - Add/remove images and videos via URLs
- **Features Management** - Add custom features to each property
- **Search & Filter** - Find properties quickly

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Admin Access

Navigate to `/admin/login` to access the admin panel.

**Demo Credentials:**
- Email: `admin@example.com`
- Password: `admin123`

## Customization

### Site Configuration

Edit `src/data/mockData.ts` to customize:

```typescript
export const siteConfig: SiteConfig = {
  siteName: 'Your Company Name',
  logo: '/logo.png',
  tagline: 'Your Tagline Here',
  description: 'Your company description...',
  phone: '+1 (555) 123-4567',
  whatsapp: '15551234567', // WhatsApp number without + or spaces
  email: 'contact@yourcompany.com',
  address: 'Your Address Here',
  instagram: 'yourusername',
  facebook: 'yourusername',
  primaryColor: '#1e3a5f',
  secondaryColor: '#d4af37',
};
```

### Colors

The template uses a blue and gold color scheme. To customize:

1. Update the colors in `siteConfig`
2. Modify Tailwind classes in components (search for `blue-900`, `amber-500`, etc.)

### Adding Properties

Properties can be added via:
1. **Admin Panel** - Log in and use the "Add Property" button
2. **Mock Data** - Add entries to `initialProperties` in `src/data/mockData.ts`

### Property Fields

Each property includes:
- Title, Description, Price
- Type (Sale/Rent) and Status (Available/Sold/Rented/Pending)
- Bedrooms, Bathrooms, Area
- Address and City
- Features (array of strings)
- Images and Videos (array of URLs)
- Featured flag

## Project Structure

```
src/
├── app/
│   ├── admin/
│   │   ├── login/
│   │   │   └── page.tsx      # Admin login page
│   │   └── page.tsx          # Admin dashboard
│   ├── property/
│   │   └── [id]/
│   │       └── page.tsx      # Property detail page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── admin/
│   │   └── PropertyForm.tsx  # Property add/edit form
│   ├── ContactSection.tsx    # Contact section
│   ├── Footer.tsx            # Site footer
│   ├── Hero.tsx              # Hero section
│   ├── Navbar.tsx            # Navigation bar
│   ├── PropertiesSection.tsx # Properties listing
│   ├── PropertyCard.tsx      # Property card component
│   ├── ServicesSection.tsx   # Services section
│   └── WhatsAppButton.tsx    # Floating WhatsApp button
├── context/
│   └── DataContext.tsx       # Global state management
├── data/
│   └── mockData.ts           # Mock data and configuration
└── types/
    └── index.ts              # TypeScript types
```

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **React Context** - State management
- **LocalStorage** - Data persistence (mock database)

## Production Notes

For production use, consider:

1. **Database Integration** - Replace localStorage with a real database (PostgreSQL, MongoDB, etc.)
2. **Authentication** - Implement proper authentication (NextAuth.js, Clerk, etc.)
3. **Image Hosting** - Use a CDN or cloud storage (AWS S3, Cloudinary, etc.)
4. **Email Service** - Connect contact form to an email service (SendGrid, Resend, etc.)
5. **Analytics** - Add Google Analytics or similar

## License

This template is free to use for personal and commercial projects.

---

Built with Next.js + Tailwind CSS
