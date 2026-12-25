# Property Portal Specification

## 1. Goal

Build a property portal for browsing and listing properties in Yangon and Mandalay. Visitors can discover properties for sale or rent. Owners can manage their listings. Administrators oversee listings and users.

## 2. Project structure

```text
frontend/   React + Vite web application
backend/    Express + SQLite + Prisma ORM 7 API
Mobile/     Reserved for a future mobile application
```

Keep web and API projects independently runnable. Mobile development is deferred.

## 3. Roles

| Role | Capabilities |
| --- | --- |
| Guest | Browse, search, filter and view published properties. A demo guest account is also available. |
| Owner | Browse and create, edit, and manage their own property listings. |
| Admin | View and manage all listings and user accounts, and approve or reject submissions. |

Public browsing requires no login. Demo accounts for each role should be documented in the README for local use.

## 4. Property workflow

Owners create listings with a title, description, city, township, address, sale or rent purpose, property type, price in MMK, area in square feet, bedrooms, bathrooms and images. Owners can save drafts and submit for review. Admins approve or reject submissions with a reason. Only published listings appear publicly. Owners can mark a property sold or rented. Changes to published listings return them to review.

Cities are limited to Yangon and Mandalay. Property types initially include apartment, condo, house and land. Bedroom and bathroom counts may be omitted for land.

## 5. Web experience

- Home page with city selection, Buy and Rent browsing, and featured listings.
- Results page with keyword, city, township, purpose, type and price filters, sorting and pagination.
- Property detail page with image gallery, key facts and owner contact details.
- Login and logout, owner dashboard and listing form.
- Admin dashboard for review and user management.
- Responsive layouts, accessible form labels, loading, empty and error states.

Use React, Vite and shadcn/ui with preset `b6sUdwFcm` (`--preset b6sUdwFcm`). Use consistent components across pages.

## 6. Backend and data

Use Express, SQLite and Prisma ORM 7. Provide a JSON API for sessions, current user, properties, owner listings and administrative review and user management. Validate inputs and enforce role and ownership rules server-side. Return consistent errors and appropriate HTTP status codes.

Core records include User, Property and PropertyImage. Properties reference their owner and track status, review reason and timestamps. Support database migrations and a repeatable seed command.

Suggested routes include `/api/properties`, `/api/properties/:id`, `/api/me`, `/api/login`, `/api/logout`, `/api/owner/properties`, and `/api/admin` resources. Document request and response shapes during implementation.

## 7. Sample data

Seed local demo accounts for Admin, Owner and Guest with documented login credentials. Include multiple owners and at least 24 varied listings across both cities, sale and rent, with realistic MMK prices, township names, descriptions and usable images. Include drafts, pending, published, rejected and completed listings to exercise workflows. Keep demo credentials limited to development fixtures.

## 8. Acceptance criteria

- A fresh checkout can install dependencies, migrate, seed and run both projects using documented commands.
- Guests can find published listings in either city and open details.
- Owners can submit and manage their own listings.
- Admins can review submissions and manage users and listings.
- Seeded accounts can log in with their documented credentials.
- Filters, pagination and role-specific screens work with seeded data.
- Mobile-sized web layouts remain usable.

## 9. Initial scope decisions

Buy and Sell share sale listings. Listing creation is an owner workflow. Payments, messaging, maps and native mobile apps are outside the initial release. Confirm these assumptions before expanding scope.
