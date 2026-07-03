# Augustine Woodworks & Traders - Portfolio Website

A fast, responsive, and modern small business website built for **Augustine Woodworks & Traders**, a premium custom solid wood furniture manufacturing, designer doors, modular cabinetry, and timber trading company located in Chintamani, Karnataka. The site is optimized for speed, mobile-first design, SEO, and accessibility.

## Live Demo
The site is configured to be hosted for free on **GitHub Pages**. Once pushed to your repository, it will be available at:
`https://<your-username>.github.io/<your-repo-name>/`

---

## Project Structure
```text
website/
├── index.html          # Home page (Hero, Services highlights, Featured work, Testimonials)
├── about.html          # Story, Timber seasoning values, profile of Anthony Swamy
├── services.html       # Dynamic catalog of services (Furniture, Doors, Cabinetry, Trading)
├── gallery.html        # Filterable project showcase with category buttons and Lightbox
├── contact.html        # Contacts, WhatsApp chat, FormSubmit form, Google Map, schema markup
├── robots.txt          # Crawler instructions
├── sitemap.xml         # Site structure index
├── favicon.ico         # Legacy favicon support
├── data/
│   ├── gallery.json       # Database of projects (Furniture, doors, etc.)
│   ├── services.json      # Structured list of woodcraft services
│   └── testimonials.json  # Client testimonials & reviews
└── assets/
    ├── css/
    │   └── main.css       # Styling & theme variables
    ├── js/
    │   ├── main.js        # Sticky headers, mobile hamburger drawers
    │   ├── gallery.js     # Lightbox triggers & category filtering
    │   └── services.js    # Dynamic services loader
    ├── images/
    │   ├── hero_bg.jpg          # Home page background
    │   ├── about_team.jpg       # Blueprint & materials image
    │   ├── kitchen_project.jpg  # Modular kitchen cabinet cover
    │   ├── bathroom_project.jpg # Modular carpentry paneling cover
    │   ├── living_project.jpg   # Floating wood console cover
    │   └── outdoor_project.jpg  # Cedar deck cover
    └── icons/
        └── favicon.svg          # Crisp brand mark vector favicon
```

---

## How to Maintain and Update Content

This website is designed to be **highly maintainable**. Routine updates require no modifications to HTML or JavaScript files.

### 1. Adding a New Project to the Gallery
To add a new project to the portfolio:
1.  **Prepare the Image**:
    *   Compress the photo to an optimized format (JPG/PNG/WebP).
    *   Aim for a landscape aspect ratio (preferably `4:3` or `16:9` at around `1200x900px`).
    *   Upload/save the image file inside `assets/images/` (e.g., `assets/images/new_bed.jpg`).
2.  **Update the Data**:
    *   Open `data/gallery.json` in a text editor.
    *   Add a new JSON block at the beginning:
    ```json
    {
      "id": "project-6",
      "title": "Teak Wood Double Bed",
      "category": "furniture",
      "year": "2026",
      "description": "Bespoke king-sized bed frame crafted from genuine seasoned teakwood with custom carvings.",
      "image": "assets/images/new_bed.jpg",
      "thumbnail": "assets/images/new_bed.jpg"
    }
    ```
    *   **Category Options**: `furniture`, `doors`, or `interior`.
3.  **Deploy**: Save and push your changes to GitHub.

### 2. Modifying Services or Pricing
To change descriptions, features, or pricing:
1.  Open `data/services.json`.
2.  Edit the corresponding fields.
3.  Save and push changes.

### 3. Updating Testimonials
To edit client reviews:
1.  Open `data/testimonials.json`.
2.  Change the text, name, rating (1-5 stars), or associate it with a different image.

### 4. Updating Contact Details & Form Settings
*   **FormSubmit Recipient**:
    The contact form submits directly to `augustinekumar202@gmail.com`. If you ever need to change the target email address, open `contact.html` and modify the action attribute:
    ```html
    <form id="contact-form" action="https://formsubmit.co/augustinekumar202@gmail.com" method="POST">
    ```
*   **Phone & Email Texts**:
    Update the phone numbers, email address, address details, and hours of operation in `contact.html` and the global footers of all five HTML pages.
*   **WhatsApp Numbers**:
    Update the WhatsApp links inside `index.html` and `contact.html`:
    *   Anthony Swamy: `href="https://wa.me/919448310927"`
    *   Office Phone: `href="https://wa.me/919036631984"`
    *(Ensure the number starts with the country code `91` without any spaces or plus signs).*

---

## Deployment to GitHub Pages

1.  **Initialize Git** (if not already done):
    ```bash
    git init
    git add .
    git commit -m "Initial commit - Augustine Woodworks & Traders"
    ```
2.  **Link to GitHub & Push**:
    Create a repository on GitHub, then execute:
    ```bash
    git remote add origin https://github.com/your-username/your-repo-name.git
    git branch -M main
    git push -u origin main
    ```
3.  **Activate Pages**:
    *   Go to your repository settings on GitHub.
    *   Select **Pages** from the left sidebar.
    *   Under **Build and deployment**, set the source to **Deploy from a branch**.
    *   Choose the **main** branch (and folder `/ (root)`), then click **Save**.
