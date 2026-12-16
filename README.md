# Coast to Coast

Responsive maintenance and remodeling landing page. Plain HTML, CSS, and JavaScript; no build or dependencies.

## Features

- Responsive navigation and service links
- Filterable photo gallery with accessible modal and Escape-to-close
- Live Calendly consultation calendar and contact form with browser validation
- Email drafts addressed to maintenancesharks@gmail.com

## Important delivery behavior

Appointments are booked through https://calendly.com/maintenancesharks/30min — 30-minute phone consultations, Monday–Friday, 9 a.m.–5 p.m. America/Los_Angeles. Calendly collects the customer phone number and handles booking confirmation. The contact form opens the visitor's email application using mailto; visitors must send the email themselves. No credentials belong in this public repository.

The gallery uses Unsplash reference photography, clearly labeled as inspiration. Replace these with the company's actual work. Fonts load from Google Fonts; system fonts provide a fallback. Confirm service offerings and add the company's service area before promoting the site.

## GitHub Pages

1. Create a public repository named `coast-to-coast` in the desired GitHub account.
2. Upload all files in this folder to its root.
3. Open Settings > Pages. Under Build and deployment select Deploy from a branch, then main and / (root). Save.
4. GitHub will display the published URL, normally https://USERNAME.github.io/coast-to-coast/.

A `.nojekyll` file is included. No domain is required. When a domain is ready, configure it in Settings > Pages > Custom domain and apply GitHub's displayed DNS instructions. No custom domain is currently configured.

## Local preview

Run `python3 -m http.server 4173` from this folder and visit http://localhost:4173.

## Files

- index.html: page content and photo references
- style.css: styling and responsive layouts
- app.js: navigation, gallery, and forms
