# Guide: Replacing Website Assets

This guide explains how to replace the placeholder images and content with your actual SM3 Creative assets.

## 1. Replacing Images (Image Database)

I have created an "Image Database" to make it easy for you to manage your assets:
- **Location:** `src/constants/assets.ts`
- **How to use:** 
  1. Open that file.
  2. Replace the URLs (like `https://picsum.photos/...`) with your real image links.
  3. The website will automatically update everywhere that image is used.

### Local Files (Recommended)
1. Upload your images to the project (e.g., in a new folder `/public/images/`).
2. Update the paths in `src/constants/assets.ts` to point to your local files (e.g., `/images/hero.jpg`).

---

## 2. Component Locations

Here is a map of where to find each part of the website:

- **Navigation & Theme Toggle:** `src/components/Navbar.tsx`
- **Main Heading & Hero:** `src/components/Hero.tsx`
- **About & Values:** `src/components/About.tsx`
- **Services Grid:** `src/components/Services.tsx`
- **Design Workflow:** `src/components/Workflow.tsx`
- **Case Studies / Work:** `src/components/CaseStudies.tsx`
- **Client Logos:** `src/components/Clients.tsx` (You can update the `brands` array names or replace with `<img>` tags for real logos).
- **Contact Form & Footer:** `src/components/Contact.tsx` and `src/components/Footer.tsx`.

---

## 3. Dark Mode Customization

The theme toggle switches the `.dark` class on the `<html>` element. Tailwind's `dark:` variant is used throughout the components.
- To tweak dark mode colors, look for classes starting with `dark:` in the TSX files.
- Example: `dark:bg-zinc-900` or `dark:text-white`.

## 4. Mobile Responsive Navigation

The navigation is already configured to be responsive.
- **Desktop:** A centered floating pill.
- **Mobile:** A compact pill that opens a full-screen menu when the hamburger icon is clicked.
- To adjust the mobile layout, check the `md:hidden` and `md:flex` classes in `src/components/Navbar.tsx`.

---

Need more help? Just ask the AI to modify a specific section for you!
