# Gurmad Educational Hub Website

A professional, responsive, and animated website for Gurmad Educational Hub - Your gateway to global education.

🌐 **Live Site:** [https://gurmadeducationalhub.vercel.app](https://gurmadeducationalhub.vercel.app)

![Gurmad Educational Hub](https://img.shields.io/badge/Gurmad-Educational_Hub-blue)
![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-blue)
![Supabase](https://img.shields.io/badge/Supabase-Database-green)

## 🌟 Features

- **Multi-Page Application** - Dedicated pages for admissions, scholarships, visas, blogs, and partners
- **Admin Panel** - Full-featured admin dashboard for content management
- **Supabase Integration** - Real-time database with authentication
- **Beautiful Animations** - Smooth animations using Motion (Framer Motion) throughout
- **Dark/Light Mode** - Persistent theme toggle with smooth transitions
- **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- **Search & Filter** - Advanced filtering for scholarships and content
- **Form Validation** - Contact and application forms with comprehensive validation
- **Email Integration** - EmailJS for contact forms, Supabase Auth for password reset
- **Modern Design** - Clean, professional aesthetics with gradient accents

## 📋 Pages

### Public Pages
1. **Home** - Landing page with hero section and services overview
2. **About** - About Gurmad Educational Hub
3. **Admissions** - University admission programs (Bachelor, Master, PhD)
4. **Scholarships** - Scholarship opportunities by level
5. **Visas** - Visa assistance (Student, Tourist, Others)
6. **Blogs** - Educational articles and news
7. **Partners** - Partner universities and institutions
8. **Contact** - Contact form and information
9. **Application Form** - Universal application form

### Admin Pages
1. **Admin Login** - Secure authentication with forgot password
2. **Admin Dashboard** - Overview with statistics
3. **Admissions Management** - Manage admission programs
4. **Scholarships Management** - Manage scholarship listings
5. **Visas Management** - Manage visa information
6. **Blogs Management** - Create and edit blog posts
7. **Partners Management** - Manage partner institutions
8. **Admin Settings** - User management and security

## 🚀 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Step 1: Clone or Download

```bash
# If using Git
git clone <repository-url>

# Or download and extract the ZIP file
```

### Step 2: Install Dependencies

```bash
# Navigate to project directory
cd gurmad-educational-hub

# Install dependencies using npm
npm install

# Or using yarn
yarn install
```

### Step 3: Run Development Server

```bash
# Start development server
npm run dev

# Or using yarn
yarn dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Build for Production

```bash
# Build the project
npm run build

# Or using yarn
yarn build

# Preview the production build
npm run preview
```

The production-ready files will be in the `dist` folder.

## 📁 Project Structure

```
gurmad-educational-hub/
├── src/
│   ├── components/          # Reusable components
│   │   ├── ui/             # UI components (shadcn)
│   │   ├── figma/          # Figma-specific components
│   │   ├── Navbar.tsx      # Navigation component
│   │   ├── Footer.tsx      # Footer component
│   │   ├── Hero.tsx        # Home hero section
│   │   ├── PageHero.tsx    # Page hero template
│   │   └── ...
│   ├── pages/              # Page components
│   │   ├── HomePage.tsx
│   │   ├── BachelorScholarshipsPage.tsx
│   │   ├── MastersScholarshipsPage.tsx
│   │   ├── PhDScholarshipsPage.tsx
│   │   ├── StudentVisaPage.tsx
│   │   ├── TouristVisaPage.tsx
│   │   ├── OtherVisaPage.tsx
│   │   ├── CoursesPage.tsx
│   │   ├── FellowshipPage.tsx
│   │   ├── ConferencesPage.tsx
│   │   └── ContactPage.tsx
│   ├── styles/             # Global styles
│   │   └── globals.css
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
├── public/                 # Static assets
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Technology Stack

### Frontend
- **React 18.3** - UI library
- **TypeScript 5.6** - Type safety
- **Vite 5.4** - Build tool
- **Tailwind CSS 4.0** - Utility-first CSS framework
- **Motion (Framer Motion)** - Animation library
- **Lucide React** - Icon library

### Backend & Services
- **Supabase** - Database, authentication, and real-time features
- **EmailJS** - Contact form email delivery
- **Vercel** - Hosting and deployment

### Admin Features
- **Row Level Security (RLS)** - Secure data access
- **Service Role Authentication** - Admin operations
- **Real-time Updates** - Live data synchronization

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Deploy (Vercel auto-detects Vite configuration)

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Other Platforms

Build the project and deploy the `dist` folder to any static hosting service (GitHub Pages, AWS S3, etc.)

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
VITE_SUPABASE_JWT_SECRET=your_jwt_secret

# Contact Information
VITE_CONTACT_EMAIL=Bulqaasacademy@gmail.com
VITE_CONTACT_PHONE=+252907327475
VITE_WHATSAPP_NUMBER=+252907327475

# Email Configuration (EmailJS)
VITE_ADMIN_EMAIL=Bulqaasacademy@gmail.com
VITE_GMAIL_APP_PASSWORD=your_app_password
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_EMAILJS_CONTACT_TEMPLATE_ID=your_template_id
VITE_EMAILJS_SCHOLARSHIP_TEMPLATE_ID=your_template_id
VITE_EMAILJS_ADMISSION_TEMPLATE_ID=your_template_id
VITE_EMAILJS_VISA_TEMPLATE_ID=your_template_id

# Social Media
VITE_FACEBOOK_URL=https://www.facebook.com/share/17T7hfRQzZ/?mibextid=wwXIfr
VITE_TIKTOK_URL=https://www.tiktok.com/@gurmadeducationalhub
VITE_WHATSAPP_URL=https://wa.me/252907327475
```

**Important:** Never commit the `.env` file to Git!

### Customization

- **Colors**: Modify `styles/globals.css` for theme colors
- **Content**: Update data in page components
- **Animations**: Adjust animation variants in components
- **Routing**: Modify `App.tsx` for route changes

## 📧 Contact Form Integration

The contact form is ready for backend integration. To connect with NodeMailer or other email services:

1. Set up a backend API endpoint
2. Update the `handleSubmit` function in `ContactPage.tsx`
3. Add environment variables for email configuration

Example integration:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (validateForm()) {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  }
};
```

## 🗄️ Database Setup

### Supabase Database

The project uses Supabase with the following tables:
- `admissions` - University admission programs
- `scholarships` - Scholarship opportunities
- `visas` - Visa information
- `blog_posts` - Blog articles
- `partners` - Partner institutions
- `admin_users` - Admin authentication (legacy)

**Setup:**
1. Create Supabase project
2. Run SQL script from `DB/complete-database-setup.sql`
3. Configure Row Level Security (RLS) policies
4. Create admin users in Supabase Authentication
5. Update environment variables

**Documentation:**
- `SETUP-INSTRUCTIONS.md` - Complete setup guide
- `SUPABASE-AUTH-SETUP.md` - Authentication configuration
- `FORGOT-PASSWORD-GUIDE.md` - Password reset setup

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Contact & Support

- **Email:** Bulqaasacademy@gmail.com
- **Phone:** +252907327475
- **WhatsApp:** +252907327475
- **Website:** [https://gurmadeducationalhub.vercel.app](https://gurmadeducationalhub.vercel.app)
- **Location:** Bosaso, Garowe, Somalia

### Social Media
- **Facebook:** [Gurmad Educational Hub](https://www.facebook.com/share/17T7hfRQzZ/?mibextid=wwXIfr)
- **TikTok:** [@gurmadeducationalhub](https://www.tiktok.com/@gurmadeducationalhub)

## 🙏 Acknowledgments

- Design inspired by modern education platforms
- Icons from Lucide React
- Animations from Framer Motion
- Database and Auth from Supabase
- Email service from EmailJS
- Hosting on Vercel

## 📄 License

This project is proprietary software owned by Gurmad Educational Hub.

---

**Built with ❤️ by Gurmad Educational Hub Team**

*Transforming educational dreams into reality*

© 2024 Gurmad Educational Hub. All rights reserved.
