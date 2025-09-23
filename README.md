# INERA SOFTWARE - Corporate Website

This is a Next.js project for the INERA SOFTWARE corporate website, built and customized collaboratively. The application showcases the company's brand, services, and career opportunities, featuring a modern design and interactive elements.

## Tech Stack

- **Framework:** Next.js (with App Router)
- **Styling:** Tailwind CSS & ShadCN UI Components
- **AI Integration:** Genkit for AI-powered features
- **Language:** TypeScript

## Key Features Implemented

### 1. Global UI & Navigation

- **Welcome Screen:** A full-screen animated welcome screen with the company logo and tagline that runs once when a user first visits the site.
- **Consistent Branding:** The company name "INERA SOFTWARE" is now consistently displayed in the header and footer across the entire application.
- **Sticky Header:** The navigation header remains fixed at the top of the screen for easy access. It includes links to all major sections of the site.
- **Smooth Scrolling Navigation:** The "Who We Are" and "What We Do" links in the header smoothly scroll the user to the corresponding sections on the homepage rather than loading new pages.
- **Home Button:** A "Home" link has been added to the main navigation menu for clear and easy access back to the main landing page.

### 2. Homepage (`/`)

- **Hero Section:** A visually engaging hero section with a dynamic background image and clear call-to-action buttons.
- **Informational Accordions:** "Who We Are" and "What We Do" sections are presented in an elegant accordion layout.
- **Password-Protected Content:** The "Video" and "Prototype" sections are password-protected to control access.

### 3. About Us Page (`/about-us`)

- **Professional Redesign:** The page was redesigned for a more professional and modern aesthetic.
- **Futuristic Background:** Features a static, high-quality background image with a "robotic and futuristic" theme.
- **Polished Content Card:** The central card containing company information was updated with a cleaner, more visually appealing design.
- **Updated Content:** The heading was changed to "What is Inera Software all about" for better engagement.

## How to Run Locally

To get started with development, follow these steps:

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Run the Development Server:**
    ```bash
    npm run dev
    ```

This will start the development server, typically on `http://localhost:9002`.

## Pushing Changes to GitHub

To save your work and update your remote repository, use the following commands:

```bash
# 1. Stage all your changes
git add .

# 2. Commit the changes with a descriptive message
git commit -m "Your descriptive commit message here"

# 3. Push the commit to the main branch on GitHub
git push origin main
```
