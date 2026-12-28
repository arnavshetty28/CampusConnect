# CampusConnect — Campus Lost & Found

**One-line pitch:** A student-friendly campus lost-and-found board that helps people report missing belongings, discover found items and reconnect owners with their property.

## The problem
Lost belongings are often reported through scattered class groups, informal messages or word of mouth. Students may not know where to look for found items, and useful reports can quickly get buried.

## The solution
CampusConnect puts lost and found reports in one simple, searchable campus board. Students can add a report, filter by type or category, view its details and mark an item as returned after a handover is confirmed.

## Live demo
https://arnavshetty28.github.io/CampusConnect/

## Features in this prototype
- Responsive layout for desktop and mobile
- Create lost-item and found-item reports
- Search by item name, location, category and description
- Filter reports by lost, found, returned and category
- Dashboard counters for reports, lost items, found items and returned items
- View report details and mark an item as returned
- Sample reports for a quick demonstration
- Browser-local storage so reports remain in the same browser after refresh
- Safe text rendering for user-entered report content
- No external libraries, build tools or API keys required

## Technology
- HTML5
- CSS3
- Vanilla JavaScript
- Browser localStorage
- GitHub Pages for static hosting

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Use **Report an item** to add a sample lost or found report.

No package installation or build command is required.

## Important scope and limitations
This is a front-end demonstration, not a live multi-user campus service. Reports are stored only in the current browser and are not visible to other users or devices. It does not include student login, a shared cloud database, image uploads, private claim requests, identity verification or administrator moderation. Do not enter real personal or sensitive information. A real campus deployment would need those services, a privacy policy, security review and permission from the institution.

## Demo walkthrough
1. Open the live demo.
2. Search for “bottle” or select “Found items”.
3. Select **View report** on a sample card to inspect its details.
4. Use **Report an item** to add a new sample report.
5. Refresh the page to demonstrate browser-local persistence.
6. Open the report and mark it returned to show the status update.

## Hackathon submission details
- **Project:** CampusConnect
- **Category/theme:** Campus utility / social impact
- **Pitch:** A student-friendly campus lost-and-found board that helps people report missing belongings, discover found items and reconnect owners with their property.
- **Problem addressed:** Campus lost-and-found information is fragmented across chats and word of mouth, making items difficult to locate and return.
- **Live demo:** https://arnavshetty28.github.io/CampusConnect/
- **Source code:** https://github.com/arnavshetty28/CampusConnect

Please check the organiser's current rules and submission form before submitting. Clearly disclose that this is a prototype and that reports are browser-local.

## Project status
The static prototype and public demo are complete. Shared accounts, database and cross-device syncing are intentionally out of scope for this version.
