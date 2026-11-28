# Yaswanth Infotech — Digital Products

A single-page landing site for **Yaswanth Infotech**, presenting its digital products, workshops, learning tracks, services, reviews and FAQs.

## What's on the page

- **Hero** with the brand tagline and call-to-action buttons
- **Products:** AI Prompt Mastery, Digital Products Guide, Digital Skills Collection, Launch & Sell Collection and other digital products
- **About** section with the founder's background
- **Learning:** workshops and courses, including AI Tools Workshops, Web Development Crash Course, Live Webinars and interview-prep material (DSA Practice, Technical Interview Practice, HR Interview Questions)
- **Services**, **Reviews** and **FAQ** (accordion)
- **Contact** section with links to Instagram, LinkedIn and email
- A welcome popup on load, and product detail popups that open from the product cards
- Keyboard support: press **Esc** to close popups

## Files

```
.
├── index.html   # Page markup and content; the 8 embedded images are inlined as base64
├── style.css    # Layout, theme colours (dark with cyan/purple/gold accents) and responsive rules
├── script.js    # Mobile menu, smooth scrolling, FAQ accordion, scroll reveal, popups
└── *.png / *.jpeg   # Product, post and task images used on the page
```

## Running it locally

No build step or dependencies are needed.

1. Clone the repository:
   ```bash
   git clone https://github.com/KoriviYaswanth2005/digial_products-yaswanthinfotech.git
   cd digial_products-yaswanthinfotech
   ```
2. Open `index.html` in a browser, or serve the folder with any static server:
   ```bash
   python3 -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

## Notes

- `index.html` is about 28 MB because the images are embedded in it as base64. Moving them into an `images/` folder and referencing them by path would make the page much lighter.
- This repository contains only the front end. Product purchase and enquiry flows are not implemented here.
- The contact form and product buttons need a backend or payment provider to be connected before going live.

## Contact

- Email: yaswanthinfotech@gmail.com
- Instagram: https://www.instagram.com/yaswanthinfotech.in/
- LinkedIn: https://www.linkedin.com/in/korivi-yaswanth-55277a2b1/

© Yaswanth Infotech. All rights reserved.
