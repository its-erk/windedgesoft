# Windedgesoft

**Innovation + Precision = Art**

Windedgesoft builds web applications, dashboards and APIs for businesses in Kenya. This repository contains the studio’s public website, four project case studies and two interactive product demos.

[Visit the website](https://its-erk.github.io/windedgesoft/) · [Explore selected work](https://its-erk.github.io/windedgesoft/#projects) · [Start a project](https://its-erk.github.io/windedgesoft/contact.html)

## Explore the work

| Project | What the case study covers | Try it |
| --- | --- | --- |
| [Velora](https://its-erk.github.io/windedgesoft/velora-case-study.html) | Recurring invoices, receipts and client balances | [Record a sample payment](https://its-erk.github.io/windedgesoft/previews/velora/) |
| [Sentinel](https://its-erk.github.io/windedgesoft/sentinel-case-study.html) | Website availability, certificate expiry and hosting renewals | [Investigate a timeout](https://its-erk.github.io/windedgesoft/previews/sentinel/) |
| [Sportivoio](https://its-erk.github.io/windedgesoft/sportivoio-case-study.html) | Publishing predictions, tracking results and managing memberships | [Visit Sportivoio](https://sportivoio.com/) |
| [AviziTrack](https://its-erk.github.io/windedgesoft/avizitrack-case-study.html) | Member registration, loan applications and cooperative operations | [Visit Avizi Investment](https://aviziinvestment.co.ke/) |

The Velora and Sentinel previews use sample data. Select **Guided tour** in either preview for a walkthrough.

## Run locally

The website uses static HTML, CSS and vanilla JavaScript. No build step or package installation is required.

From the directory where you want to keep the project, run the following commands with Git and Python 3 installed.

```bash
git clone https://github.com/its-erk/windedgesoft.git
cd windedgesoft
python3 -m http.server 8000 --bind 127.0.0.1 --directory ..
```

Open [the local homepage](http://127.0.0.1:8000/windedgesoft/). Serving the parent directory preserves the GitHub Pages project path. The server also makes sibling directories available on loopback, so use a dedicated parent directory. Press Ctrl+C to stop it.

With Apache and the repository at `/var/www/html/windedgesoft`, use [localhost/windedgesoft](http://localhost/windedgesoft/).

## Where to make changes

| Location | Purpose |
| --- | --- |
| `index.html` | Service demos, project gallery, process cards, testimonials, FAQs and footer terminal |
| `about.html` | Studio story, team, working principles and technology explorer |
| `contact.html` and `assets/js/contact.js` | Enquiry steps, validation, brief review and delivery feedback |
| `velora.html` and `sentinel.html` | Product pages and links into the demos |
| `*-case-study.html` | Project write-ups |
| `previews/` | Interactive demos and shared guided tour |
| `assets/` | Stylesheets, scripts, fonts and images |
| `sitemap.xml` and `robots.txt` | Public page URLs and crawler guidance |

Navigation and footers are repeated across the HTML pages. When changing shared links, check the product pages and case studies too.

## Test before publishing

- Check desktop and phone layouts in both themes. Use the keyboard to navigate, open Quick View and close it with Escape.
- Try the service demos, cycle through the process cards and switch between desktop, tablet and mobile previews. The tablet frame uses the desktop screenshot.
- Open both guided tours and follow each case study link.
- On Contact, select a service, add features and review the brief. Go back, change a selection and confirm the summary updates.
- **Stop before sending during routine tests.** The form uses Web3Forms even on localhost. Use simulated responses to test failures and retries without delivering a real enquiry.

## Publish to GitHub Pages

Push the reviewed site files to `main`, including new files under `assets/`. Check the [deployment runs](https://github.com/its-erk/windedgesoft/actions), then verify the [live site](https://its-erk.github.io/windedgesoft/) at desktop and phone widths.

Open a missing nested URL under `/windedgesoft/` and check that the branded 404 page loads with working **Back home** and **Our work** links. GitHub Pages uses the root `404.html`. The other error documents are available for Apache hosting through `.htaccess` when the server permits those overrides. Python’s development server ignores these rules.

## Optional ZIP export

For a separate hosting upload, run the packaging script from the repository root. The first command checks the proposed package. The second writes a ZIP and an asset manifest outside the repository.

```bash
python3 package_site.py --source . --dry-run --no-shrink
python3 package_site.py --source . --output ../windedgesoft-export
```

Review any missing-file warnings. Pillow enables optional image resizing. For a custom domain, pass `--domain` with the full destination URL to update links and error-page paths in the exported copy.

## Contact

[windedgesoft@gmail.com](mailto:windedgesoft@gmail.com) · [WhatsApp](https://wa.me/254797656305)
