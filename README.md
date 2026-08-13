# Architect Portfolio Website

A modern, full-stack portfolio platform built for a professional architect to showcase architectural projects, design philosophy, publications, experience, and downloadable documents. The platform includes a secure admin dashboard that allows all website content to be managed without modifying the source code.

---

## ✨ Features

### Public Website

* Modern editorial-style homepage
* Responsive design for desktop, tablet, and mobile
* Dynamic architectural project showcase
* Individual project pages with image galleries
* Design philosophy section
* Writing & publications section
* Experience timeline
* Skills section
* Embedded Portfolio PDF with download option
* Embedded Resume PDF with download option
* Contact page with social links and contact form
* Smooth scrolling and page transitions
* SEO-friendly architecture

### Admin Dashboard

* Secure admin authentication
* Dashboard overview
* Create, edit, and delete projects
* Upload project images
* Manage homepage content
* Update design philosophy
* Publish and edit writings
* Manage experience timeline
* Update skills
* Upload and replace portfolio PDF
* Upload and replace resume PDF
* Update contact information and social links
* Media management through Cloudinary

---

## 🛠️ Tech Stack

### Frontend

* Next.js 15
* React
* TypeScript
* Tailwind CSS
* Framer Motion
* GSAP
* Lenis Smooth Scroll
* Shadcn UI

### Backend

* Next.js API Routes / Server Actions
* MongoDB
* Mongoose

### Authentication

* NextAuth / Auth.js

### Storage

* Cloudinary

### Deployment

* Vercel
* MongoDB Atlas

---

## 📁 Project Structure

```
app/
components/
features/
actions/
lib/
hooks/
models/
schemas/
services/
types/
utils/
public/
styles/
middleware.ts
```

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/your-username/architect-portfolio.git
```

```bash
cd architect-portfolio
```

### Install dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env.local` file and add the required environment variables.

```
NEXTAUTH_SECRET=

NEXTAUTH_URL=

MONGODB_URI=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=
```

---

## Run Development Server

```bash
npm run dev
```

Application will start at

```
http://localhost:3000
```

---

## Build Production

```bash
npm run build
```

Start production server

```bash
npm start
```

---

## Project Modules

### Public Pages

* Home
* Projects
* Project Details
* Philosophy
* Writing
* Experience
* Skills
* Portfolio
* Resume
* Contact

### Dashboard

* Dashboard
* Projects
* Homepage
* Philosophy
* Writing
* Experience
* Skills
* Portfolio
* Resume
* Contact
* Media Library
* Settings

---

## Key Features

* Dynamic project management
* Unlimited image uploads
* Portfolio PDF upload and download
* Resume upload and download
* Rich content management
* Responsive image gallery
* Smooth animations
* Lazy loading
* Optimized performance
* Secure admin routes
* Search engine optimized
* Accessibility focused
* Production-ready architecture

---

## Future Enhancements

* Multi-language support
* Dark mode
* Awards & Recognition section
* Testimonials
* Project filtering
* Advanced analytics dashboard
* Email newsletter integration
* Appointment booking
* Interactive project map

---

## Deployment

This project is designed to be deployed on **Vercel** with:

* MongoDB Atlas
* Cloudinary
* NextAuth/Auth.js

---

## License

This project was developed as a custom freelance solution for a professional architect.

It is intended for portfolio and educational purposes. Redistribution or commercial reuse should comply with the project owner's licensing terms.

---

## Author

Developed by **Anuneet Singh Chauhan**

Full Stack Developer

* GitHub: https://github.com/your-username
* LinkedIn: https://linkedin.com/in/your-profile
