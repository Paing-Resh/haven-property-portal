# Haven Property Portal

A React and Vite property portal with an Express, SQLite and Prisma 7 API. Browse Yangon and Mandalay listings, explore galleries, and exercise listing workflows in a local demonstration workspace.

## Setup

Use Node.js 22.18 or newer and npm. From the project root run

```sh
npm ci --prefix backend
npm run generate --prefix backend
npm run migrate --prefix backend
npm run seed --prefix backend
npm ci --prefix frontend
```

Start the local demonstration API and web app in separate terminals

```sh
npm run dev --prefix backend
npm run dev --prefix frontend
```

Open the URL printed by Vite. The web app proxies `/api` to port 3001. The local demo API listens on the loopback address. The database is `backend/portal.db`. Seeding restores the sample records and their images. The mobile directory is reserved for future work.

## Using the portal

- Buy and Rent open the results page. Search by city or keyword, then use Filters for township, type and price. Sort and paginate results. Search filters and the current page are reflected in the URL for sharing.
- Select a property to see its gallery, facts and owner contact details.
- Open **Demo workspace** to select a sample owner or administrator. Owners can save drafts, submit listings, edit listings and mark published properties sold or rented. Administrators can review submissions, provide rejection reasons, edit listings and update user display names.
- The local demo API persists changes to SQLite. When unavailable, the workspace uses browser storage under `haven-demo-records`. User edits require the API.

The role selector is a local demonstration control. Authenticated sessions, login and logout, and server-enforced user permissions are not implemented. The demo API is for local use. Seeded users do not have login credentials. The separate `npm run start --prefix backend` command starts the public read API only.

## API

### Public endpoints

- `GET /api/properties` returns `{ items, total, page, limit }`. Optional parameters are `city`, `township`, `purpose`, `type`, `keyword`, `min`, `max`, `sort` and `page`. Sort values are `price-asc` and `price-desc`, with recent listings first by default.
- `GET /api/properties/:id` returns a published property or 404.

Each property includes its fields, `images` with URL records, and `owner` with name and email.

### Local demonstration endpoints

- `GET /api/demo/workspace` returns `{ properties, users }`.
- `POST /api/demo/properties` accepts title, description, city, township, address, purpose, type, price, area, optional bedroom and bathroom counts, images as `[{ "url": "https://..." }]`, ownerId and status. Status may be `draft` or `pending`. Returns the created property.
- `PUT /api/demo/properties/:id` accepts listing fields or a status change. Rejection requires `reviewReason`. Editing a published listing returns it to review.
- `PUT /api/demo/users/:id` accepts `{ "name": "..." }` and returns the updated user.

Errors use `{ error: string }`.

## Checks

```sh
npm run build --prefix frontend
npm test --prefix frontend
npm test --prefix backend
```

The integration test uses a temporary listing in the local database and removes it afterward. Run migration and seed first.

The frontend uses shadcn preset `b6sUdwFcm` and Tailwind CSS 4. Images and some fonts are loaded from external services.

## Languages

Use the language selector in the header to switch between English and Burmese. The selection is saved in the browser. Interface labels and unchanged seeded listing content are translated. Custom listing titles, descriptions, addresses and user names remain as entered.

## Appearance

Use the sun or moon button in the header to switch themes. The portal follows the device color preference until you choose a theme, then saves your choice in the browser.

### Editing Burmese translations

Edit [frontend/src/locales/my.json](frontend/src/locales/my.json) in a text editor. The `ui` section maps English interface text to Burmese. The other sections contain city and township names, sample property titles and types, and the sample description template. Keep the English keys and the `{township}` and `{type}` placeholders intact. Save as UTF-8 JSON. Vite picks up changes during development.
