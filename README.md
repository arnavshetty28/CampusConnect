# CampusConnect — Campus Lost & Found

**Pitch:** A simple campus community board that helps students report lost belongings, discover found items and reunite people with their property.

## Problem
Lost belongings are often reported through scattered class groups, informal messages or word of mouth. Students may not know where to look for found items, and useful reports get buried.

## Current working prototype
- Responsive landing page and report board
- Create lost and found reports
- Search by item, category, description and location
- Filter by report type and category
- Dashboard counts
- Mark reports as returned
- Browser-local persistence with localStorage
- Sample records for demonstration

## Run
Open `index.html` in a modern browser. No build step or dependencies are required.

## Important limitation
This is a front-end prototype. Reports are stored only in the current browser and are not shared between users/devices. There is no login, cloud database, image upload, private claim workflow or live deployment included yet. Do not use it for real campus personal data until these are implemented and tested.

## Stack
HTML5, CSS3, vanilla JavaScript, browser localStorage.

## Next milestones
1. Add Supabase database and row-level security.
2. Add student authentication/verification.
3. Add safe claim requests and moderation.
4. Add image upload with file validation.
5. Test accessibility, mobile browsers and security.
6. Deploy a live demo and add its URL to the hackathon submission.

## Hackathon
Prepared as a student project for JioCoder Hackathon, January 2027. Verify the current official submission form, deadline and rules before submitting.