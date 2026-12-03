# SHOP.CO – Full-Stack E-Commerce Application

A clothing store built from a given design. It has four screens: **Home**, **Shop / Category**, **Product Detail** and **Cart**. The frontend is a Next.js application, and every piece of data it shows comes from a Spring Boot REST API backed by a PostgreSQL database. Nothing on the screens is mock data.

---

## Contents

1. [Features](#features)
2. [Technologies](#technologies)
3. [Project Structure](#project-structure)
4. [Setup and Running](#setup-and-running)
5. [Architecture](#architecture)
6. [Database Design](#database-design)
7. [API Documentation](#api-documentation)
8. [Implementation Details](#implementation-details)
9. [Testing](#testing)
10. [Scope and Notes](#scope-and-notes)

---

## Features

### On every page
- An announcement bar that can be closed. Its "Sign Up Now" link goes to the newsletter form.
- A header with:
  - a **Shop** dropdown of categories, loaded from the database
  - **On Sale**, **New Arrivals** and **Brands** links
  - a product search box
  - a cart link
- A mobile menu and mobile search.
- A footer with a working **newsletter subscription**, links and payment badges.
- Pages for "not found" (an unknown product or URL) and for errors (for example when the API is unreachable, with a **Try again** button).

### Home
- A hero section with stats, and the brand bar.
- **New Arrivals** (newest products) and **Top Selling** (most sold products), each with **View All**.
- **Browse by Dress Style** (Casual, Formal, Party, Gym). Each card opens the shop filtered by that style.
- **Our Happy Customers**: 5-star reviews from the database in a carousel with arrow buttons.

### Shop / Category
- Filters for:
  - category
  - price range (a slider with two handles)
  - colours
  - sizes
  - dress style
- Filters are applied with **Apply Filter**. On mobile they open in a bottom sheet.
- Sorting: Most Popular, Newest, Price (low → high), Price (high → low), Highest Rated.
- Pagination (9 products per page) with "Showing 1–9 of N Products".
- Search results and the "On Sale" list use this same page.
- Every filter is stored in the URL, so a filtered page can be refreshed, bookmarked, shared, and navigated with the Back button.

### Product Detail
- An image gallery with thumbnails.
- Name, rating, price, original price and discount badge, and description.
- Choice of colour, size and quantity, then **Add to Cart**.
- Tabs:
  - **Product Details**
  - **Rating & Reviews**, with sorting, **Load More** and a **Write a Review** form. A new review is saved, and the product's rating is recalculated.
  - **FAQs**
- **You might also like**: up to 4 other products from the same category.

### Cart
- Change the quantity (− / +) or remove an item.
- An **Order Summary** with subtotal, promo discount, delivery fee and total. All of these are calculated by the backend.
- Promo codes: `SAVE20` (20% off) and `WELCOME10` (10% off).
- The cart is kept without a login. It survives a page refresh and closing the browser.

---

## Technologies

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS 4 |
| Backend | Java 17, Spring Boot 4.2 (Spring Web MVC, Spring Data JPA, Bean Validation), Lombok |
| Database | PostgreSQL 14+, schema and seed data managed by Flyway migrations |
| Build tools | Maven (wrapper included), npm |
| Containers | Docker, Docker Compose (optional way to run everything) |
| Testing | JUnit 5, Spring Boot Test, MockMvc |

The frontend has **no runtime dependencies other than Next.js and React**:
- icons are inline SVGs
- styling is Tailwind
- data fetching uses the built-in `fetch`
- state uses React context

The backend uses only Spring Boot starters, the PostgreSQL driver and Lombok.

---

## Project Structure

```
ecommerce-app-cyph/
├── docker-compose.yml               runs database + backend + frontend together
├── backend/                         Spring Boot REST API
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/shopco/
│       │   ├── product/             products and filter options
│       │   ├── review/              product reviews
│       │   ├── cart/                cart, cart items, promo codes, pricing
│       │   ├── newsletter/          newsletter subscriptions
│       │   ├── catalog/             categories, dress styles, colors, sizes
│       │   └── common/              CORS config, paging DTO, error handling
│       ├── main/resources/
│       │   ├── application.yml
│       │   └── db/migration/        Flyway migrations V1–V5
│       └── test/                    controller, service and repository tests
│
└── frontend/                        Next.js application
    ├── Dockerfile
    ├── .env.example
    ├── public/images/               product, hero, brand, dress style and payment images
    └── src/
        ├── app/                     routes: /, /shop, /product/[slug], /cart
        ├── components/              UI grouped by feature (home, shop, product, review, cart, layout, ui)
        ├── context/                 CartContext (cart state shared by all pages)
        ├── hooks/                   useDismiss (close menus on outside click / Escape)
        ├── lib/api/                 one file per backend feature + shared fetch client
        ├── lib/                     price/date formatting, shop URL helpers
        └── types/                   TypeScript types that mirror the API DTOs
```

Each backend feature package uses the same layers:

```
<feature>/
├── controller/    HTTP endpoints only
├── service/       interface (what the feature does)
│   └── impl/      implementation (business rules, transactions)
├── repository/    Spring Data JPA repositories
├── entity/        JPA entities (database tables)
├── dto/           request and response objects (what the API sends and receives)
└── mapper/        entity → DTO conversion
```

---

## Setup and Running

First, get the code:

```bash
git clone https://github.com/parindyaliyanage/ecommerce-app-cyph.git
cd ecommerce-app-cyph
```

Then there are two ways to run the project:

- **Option A, Docker:** one command and nothing else to install except Docker.
- **Option B, manual:** run PostgreSQL, the backend and the frontend yourself. This is the better choice for development.

### Option A: Docker

Requires [Docker Desktop](https://www.docker.com/products/docker-desktop/), or Docker Engine with the Compose plugin.

```bash
docker compose up --build
```

The first build downloads the dependencies and takes a few minutes. When the backend logs `Started BackendApplication`, open:

- Frontend: **http://localhost:3000**
- API: **http://localhost:8080/api**

Compose starts three containers:

| Service | Image | Notes |
|---|---|---|
| `db` | `postgres:16-alpine` | Data is kept in the `db-data` volume. It is not published to the host, so it never clashes with a local PostgreSQL. |
| `backend` | built from `backend/Dockerfile` | Starts after the database is healthy. Flyway creates the schema and seed data on the first start. |
| `frontend` | built from `frontend/Dockerfile` | A production build (`next build` + `next start`) |

If port 3000 or 8080 is already in use, choose other ports. The API URL and CORS settings follow automatically:

```bash
FRONTEND_PORT=3001 BACKEND_PORT=8081 docker compose up --build
```

To stop the containers, press `Ctrl+C` or run `docker compose down`. Running `docker compose down -v` also deletes the database volume, so the next start begins with fresh seed data.

The backend tests are not run inside Docker, because they need their own database (see [Running the checks](#running-the-checks)).

### Option B: Manual

#### Prerequisites

- **Java 17** or newer
- **Node.js 20.9** or newer (with npm)
- **PostgreSQL 14** or newer, running on `localhost:5432`

Maven does not need to be installed, because the project includes the Maven wrapper (`./mvnw`).

#### 1. Create the database

Connect as a PostgreSQL superuser and run the SQL below. How you connect depends on how PostgreSQL was installed:

- macOS (Homebrew): `psql postgres`
- Linux: `sudo -u postgres psql`
- Windows: `psql -U postgres` (or the Query Tool in pgAdmin)

```sql
CREATE ROLE shopco WITH LOGIN PASSWORD 'shopco';
CREATE DATABASE shopco OWNER shopco;
CREATE DATABASE shopco_test OWNER shopco;   -- used only by the backend tests
```

You only need to create the databases. When the backend starts, Flyway creates every table and inserts the seed data (13 products, their images, colours and sizes, 41 reviews, and 2 promo codes).

#### 2. Start the backend

```bash
cd backend
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

The API runs at **http://localhost:8080/api**. To check that it works, open http://localhost:8080/api/products in the browser.

The defaults are in `application.yml`. They can be changed with environment variables:

| Variable | Default | Purpose |
|---|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5432/shopco` | Database connection |
| `DB_USERNAME` / `DB_PASSWORD` | `shopco` / `shopco` | Database credentials |
| `PORT` | `8080` | API port |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000` | Frontend origin(s) allowed to call the API |
| `TEST_DB_URL` | `jdbc:postgresql://localhost:5432/shopco_test` | Database used by the tests |

#### 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env.local      # Windows: copy .env.example .env.local
npm run dev
```

`.env.local` sets `NEXT_PUBLIC_API_URL=http://localhost:8080/api`. Change it if the backend runs on a different port.

The Next.js server uses the same URL by default. It can be given a different address with the optional `API_INTERNAL_URL` variable. Docker uses this so the frontend container reaches the backend by its service name, `http://backend:8080/api`.

Open **http://localhost:3000**.

The backend must be running first. If it is not, the frontend shows "Something went wrong" with a **Try again** button.

#### Production build (optional)

```bash
cd frontend
npm run build
npm start
```

### Running the checks

```bash
cd backend  && ./mvnw test                  # 48 backend tests
cd frontend && npm run lint && npm run build
```

---

## Architecture

```mermaid
flowchart LR
    subgraph Browser
        UI["React components<br/>(client: filters, cart, reviews, menus)"]
        LS[("localStorage<br/>cart id")]
    end

    subgraph Next["Next.js server (port 3000)"]
        Pages["Server components<br/>(Home, Shop, Product, Cart pages)"]
    end

    subgraph API["Spring Boot (port 8080)"]
        C["Controllers"] --> S["Services<br/>(interface + impl)"]
        S --> R["Repositories<br/>(Spring Data JPA)"]
        EH["GlobalExceptionHandler"]
    end

    DB[("PostgreSQL<br/>schema by Flyway")]

    Pages -- "fetch JSON (page render)" --> C
    UI -- "fetch JSON (user actions)" --> C
    UI <--> LS
    R --> DB
```

### How a page is built

1. **Server rendering.** Product lists, product details, filter options, categories and featured reviews are fetched by **React Server Components** on the Next.js server. Independent requests run in parallel with `Promise.all`. The HTML arrives complete, which helps both first-load speed and SEO.
2. **Interactivity in the browser.** Only the interactive parts are client components, for example:
   - the filter panel, sort dropdown and image gallery
   - the Add to Cart button and the cart page
   - the review form and the newsletter form

   These call the API directly from the browser. CORS on the backend allows this for the frontend's origin.
3. **Backend layers.**
   - The **controller** receives the HTTP request and validates the input (`@Valid`).
   - The **service** applies the business rules inside a transaction.
   - The **repository** reads and writes the database.
   - Entities are converted to **DTOs** by mappers, so database classes are never exposed by the API.
4. **Errors.** A single `GlobalExceptionHandler` converts every exception into the same JSON format (see [Error format](#error-format)).
   - The frontend's `apiFetch` turns that format into an `ApiError`, so forms can show the backend's message next to the right field.
   - A network failure becomes a friendly "Could not reach the server" message.

### Example: adding a product to the cart

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser (AddToCart + CartContext)
    participant A as Spring Boot API
    participant D as PostgreSQL

    U->>B: choose color, size, quantity → "Add to Cart"
    alt no cart id in localStorage
        B->>A: POST /api/carts
        A->>D: insert cart (random UUID)
        A-->>B: 201 { id, items: [], summary }
        B->>B: save id in localStorage
    end
    B->>A: POST /api/carts/{id}/items { productId, colorId, sizeId, quantity }
    A->>D: check color/size belong to product, insert or increase quantity
    A->>A: CartPricingCalculator → subtotal, discount, delivery, total
    A-->>B: 200 full cart with summary
    B-->>U: "Added to your cart. View cart"
```

---

## Database Design

```mermaid
erDiagram
    categories      ||--o{ products       : "has"
    dress_styles    ||--o{ products       : "has"
    products        ||--o{ product_images : "has"
    products        ||--o{ product_colors : ""
    colors          ||--o{ product_colors : ""
    products        ||--o{ product_sizes  : ""
    sizes           ||--o{ product_sizes  : ""
    products        ||--o{ reviews        : "has"
    promo_codes     |o--o{ carts          : "applied to"
    carts           ||--o{ cart_items     : "contains"
    products        ||--o{ cart_items     : ""
    colors          ||--o{ cart_items     : ""
    sizes           ||--o{ cart_items     : ""

    categories {
        bigint id PK
        varchar name
        varchar slug UK
    }
    dress_styles {
        bigint id PK
        varchar name
        varchar slug UK
        varchar image_url
    }
    colors {
        bigint id PK
        varchar name UK
        char hex_code
    }
    sizes {
        bigint id PK
        varchar name UK
        int sort_order
    }
    products {
        bigint id PK
        varchar name
        varchar slug UK
        text description
        text details
        numeric price
        numeric original_price "null = not on sale"
        numeric rating
        int review_count
        int sold_count
        bigint category_id FK
        bigint dress_style_id FK
        timestamptz created_at
    }
    product_images {
        bigint id PK
        bigint product_id FK
        varchar url
        int sort_order
    }
    product_colors {
        bigint product_id PK, FK
        bigint color_id PK, FK
    }
    product_sizes {
        bigint product_id PK, FK
        bigint size_id PK, FK
    }
    reviews {
        bigint id PK
        bigint product_id FK
        varchar author_name
        numeric rating
        text comment
        boolean verified
        timestamptz created_at
    }
    promo_codes {
        bigint id PK
        varchar code UK
        int discount_percent
        boolean active
    }
    carts {
        uuid id PK
        bigint promo_code_id FK
        timestamptz created_at
        timestamptz updated_at
    }
    cart_items {
        bigint id PK
        uuid cart_id FK
        bigint product_id FK
        bigint color_id FK
        bigint size_id FK
        int quantity
    }
    newsletter_subscribers {
        bigint id PK
        varchar email UK
        timestamptz created_at
    }
```

### Design decisions

- **Lookup tables** (`categories`, `dress_styles`, `colors`, `sizes`) hold the filter options. The filter sidebar is built from them, so a new colour or category appears in the UI without any frontend change.
- **Many-to-many** relationships for product colours and sizes, through `product_colors` and `product_sizes`.
- **`original_price`** is `NULL` for a product that is not on sale. The discount percent is calculated from the two prices, so it is never stored twice. A `CHECK` constraint ensures that `original_price > price`.
- **`rating` and `review_count`** are stored on the product as copies of the review aggregates. Product lists then do not have to aggregate reviews on every request. They are recalculated whenever a review is added.
- **`sold_count`** drives the "Top Selling" / "Most Popular" sort.
- **`carts.id` is a UUID.** There is no login, so the cart id must not be guessable.
- **`cart_items` has `UNIQUE (cart_id, product_id, color_id, size_id)`.** Adding the same product in the same colour and size again increases the quantity instead of creating a second row.
- **Constraints in the database:** `CHECK` rules for prices, ratings (0.5–5), quantities (> 0) and discount percentages (1–100), plus unique slugs and emails. These protect the data even if a bug slipped past the API validation.
- **Indexes** on the foreign keys and on `price`, which are the columns used by the shop filters.

### Migrations (Flyway)

| Version | Purpose |
|---|---|
| `V1__create_schema.sql` | All tables, constraints and indexes |
| `V2__seed_data.sql` | Categories, dress styles, colours, sizes, 13 products, images, reviews, promo codes |
| `V3__reuse_available_images.sql` | Points products without their own photo at one of the supplied photos |
| `V4__remove_quotes_from_review_comments.sql` | Removes quote characters from seeded review text (the UI adds them) |
| `V5__use_dress_style_images.sql` | Uses the supplied dress style card images |

Migrations that have already been applied are never edited. Each change is a new migration, so every existing database can be upgraded safely.

Hibernate runs with `ddl-auto: validate`. It only checks that the entities match the schema, and it never changes the schema itself.

---

## API Documentation

Base URL: `http://localhost:8080/api`

All requests and responses use JSON.

### Endpoints

| Method | Path | Description | Success |
|---|---|---|---|
| GET | `/products` | List products with filters, sorting and paging | 200 |
| GET | `/products/{slug}` | Product detail (images, colours, sizes, details) | 200 |
| GET | `/products/{slug}/related` | Up to 4 best-selling products from the same category | 200 |
| GET | `/filters` | Categories, dress styles, colours, sizes and price range | 200 |
| GET | `/products/{slug}/reviews` | Reviews of a product (sorted, paged) | 200 |
| POST | `/products/{slug}/reviews` | Create a review and update the product rating | 201 |
| GET | `/reviews/featured` | Six latest 5-star reviews (home page) | 200 |
| POST | `/carts` | Create an empty cart | 201 |
| GET | `/carts/{cartId}` | Get a cart with its items and summary | 200 |
| POST | `/carts/{cartId}/items` | Add an item. If the same product, colour and size is already in the cart, the quantity is increased instead (that is why it returns 200, not 201). | 200 |
| PATCH | `/carts/{cartId}/items/{itemId}` | Change an item's quantity | 200 |
| DELETE | `/carts/{cartId}/items/{itemId}` | Remove an item | 200 |
| PUT | `/carts/{cartId}/promo-code` | Apply a promo code | 200 |
| POST | `/newsletter/subscriptions` | Subscribe an email to the newsletter | 201 |

Every cart endpoint returns the **whole updated cart** with freshly calculated totals. The frontend replaces its copy with the response and never calculates money itself.

### `GET /products` query parameters

All parameters are optional.

| Parameter | Example | Meaning |
|---|---|---|
| `search` | `shirt` | Product name contains the text (case-insensitive) |
| `category` | `t-shirts` | Category slug |
| `style` | `casual` | Dress style slug |
| `colors` | `Black,White` | Any of these colours |
| `sizes` | `Medium,Large` | Any of these sizes |
| `minPrice`, `maxPrice` | `50`, `200` | Price range (≥ 0) |
| `onSale` | `true` | Only products with an original price |
| `sort` | `POPULAR` | `POPULAR` (default), `NEWEST`, `PRICE_ASC`, `PRICE_DESC`, `RATING` |
| `page` | `0` | Page number, starting at 0 |
| `size` | `9` | Page size, 1–50 (default 9) |

Example: `GET /api/products?category=t-shirts&colors=Black&maxPrice=150&sort=PRICE_ASC`

```json
{
  "content": [
    {
      "id": 8,
      "name": "One Life Graphic T-shirt",
      "slug": "one-life-graphic-t-shirt",
      "imageUrl": "/images/products/t-shirt-with-tape-details.png",
      "price": 260.00,
      "originalPrice": 433.00,
      "discountPercent": 40,
      "rating": 4.6,
      "reviewCount": 13
    }
  ],
  "page": 0,
  "size": 9,
  "totalElements": 1,
  "totalPages": 1
}
```

### `GET /products/{slug}/reviews` query parameters

| Parameter | Default | Values |
|---|---|---|
| `sort` | `LATEST` | `LATEST`, `OLDEST`, `HIGHEST`, `LOWEST` |
| `page` | `0` | ≥ 0 |
| `size` | `6` | 1–50 |

### Request bodies

**`POST /products/{slug}/reviews`**
```json
{ "authorName": "Samantha D.", "rating": 5, "comment": "Great quality and fits perfectly." }
```
- `authorName`: required, at most 120 characters
- `rating`: an integer from 1 to 5
- `comment`: required, at most 1000 characters

**`POST /carts/{cartId}/items`**
```json
{ "productId": 8, "colorId": 11, "sizeId": 5, "quantity": 1 }
```
- All fields are required, and `quantity` must be 1–99.
- The colour and size must be available for that product.

**`PATCH /carts/{cartId}/items/{itemId}`**
```json
{ "quantity": 2 }
```

**`PUT /carts/{cartId}/promo-code`**
```json
{ "code": "SAVE20" }
```

**`POST /newsletter/subscriptions`**
```json
{ "email": "jane@example.com" }
```

### Cart response

```json
{
  "id": "3f1c2a9e-8b7d-4c2e-9f61-0a5b2d7c4e13",
  "items": [
    {
      "id": 12,
      "productId": 8,
      "productName": "One Life Graphic T-shirt",
      "productSlug": "one-life-graphic-t-shirt",
      "imageUrl": "/images/products/t-shirt-with-tape-details.png",
      "colorName": "Olive",
      "sizeName": "Large",
      "unitPrice": 260.00,
      "quantity": 1,
      "lineTotal": 260.00
    }
  ],
  "summary": {
    "subtotal": 260.00,
    "promoCode": "SAVE20",
    "discountPercent": 20,
    "discount": 52.00,
    "deliveryFee": 15.00,
    "total": 223.00
  }
}
```

Pricing rules (`CartPricingCalculator`):
- `total = subtotal − discount + deliveryFee`
- The discount is rounded half-up to 2 decimals.
- The delivery fee is a flat $15 (`app.pricing.delivery-fee`) and is $0 for an empty cart.

### Error format

Every error returns the same JSON body:

```json
{
  "timestamp": "2026-12-03T10:15:30Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/products/one-life-graphic-t-shirt/reviews",
  "fieldErrors": [
    { "field": "rating", "message": "must be less than or equal to 5" }
  ]
}
```

`fieldErrors` is only included for validation errors.

| Status | When |
|---|---|
| 400 | Validation failed, invalid parameter value, invalid JSON, invalid promo code, colour or size not available for the product |
| 404 | Unknown product, cart, cart item or endpoint |
| 405 | HTTP method not supported for the path |
| 409 | Email already subscribed, or another conflict with existing data |
| 500 | Unexpected error. A generic message is returned, and the details are only logged. |

---

## Implementation Details

### Frontend

- **Server components by default.** Pages fetch their data on the server. `"use client"` is used only where the browser is needed: state, events, `localStorage`, or the router.
- **Typed API client** (`src/lib/api/`).
  - `client.ts` wraps `fetch`. It builds query strings, sends JSON, and converts error responses into an `ApiError` carrying the status, message and field errors.
  - There is one file per backend feature (`products.ts`, `reviews.ts`, `cart.ts`, `newsletter.ts`).
  - The types in `src/types/` mirror the backend DTOs.
  - Requests use `cache: "no-store"`, so prices, stock options and reviews are always current.
- **URL as the source of truth for the shop page.**
  - `parseShopParams` reads the filters from the URL and ignores invalid values. `buildShopHref` writes them back.
  - The filter panel keeps a draft while the user changes options. It only updates the URL on **Apply Filter**.
  - Changing the sort or the filters always returns to page 1.
- **Guest cart.**
  - `CartContext` (React context) gives every component access to the cart.
  - Only the cart's UUID is stored in `localStorage` (`shopco-cart-id`). The cart itself lives in the database.
  - If the saved cart no longer exists (404), the id is cleared, and a new cart is created on the next "Add to Cart".
- **Money is only calculated by the backend.** The frontend formats amounts (`formatPrice`) but never adds, subtracts or applies discounts.
- **Pending and error states.**
  - Buttons show progress ("Applying...", "Adding...") and are disabled while a request runs.
  - In the cart, only the row being updated is disabled.
  - Backend validation messages are shown next to the related form fields.
- **Responsive design.** The layout is mobile-first with Tailwind breakpoints.
  - Product rows scroll horizontally on mobile and become a 4-column grid on desktop.
  - The filters move into a bottom sheet on mobile.
- **Accessibility.**
  - Semantic elements (`nav`, `main`, `dl`, `ul`).
  - Labels and `aria-label`s on icon buttons.
  - ARIA tabs on the product page.
  - Star ratings are announced as text.
  - Menus close on Escape or an outside click (`useDismiss`).
- **Design tokens.** The design's colours, fonts and card radius are defined once in `globals.css` (`@theme`) and used as Tailwind classes such as `bg-surface`, `text-muted` and `rounded-card`.
- **Images** use `next/image`, which gives responsive `sizes`, lazy loading below the fold, and eager loading for the main product image and the first shop row.

### Backend

- **Package by feature.** `product`, `review`, `cart`, `newsletter` and `catalog` each contain their own controller, service, repository, entity, DTO and mapper. Code that changes together stays together.
- **Service interface + implementation.** Controllers depend on interfaces (`ProductService`, `CartService`, …), and the logic lives in `service/impl`.
- **Dynamic filtering** with JPA `Specification`s (`ProductSpecifications`). A condition is added only for the filters that were actually sent.
- **Stable sorting.** Every sort option also sorts by `id`, so products with equal values never move between pages.
- **N+1 avoidance.** `default_batch_fetch_size: 50` loads the images, colours and sizes of a whole page of products in a few queries. `open-in-view` is disabled.
- **Transactions.**
  - Services are `@Transactional`, and read-only methods use `readOnly = true`.
  - Creating a review and updating the product's rating happen in one transaction.
- **Validation** with Bean Validation annotations on request DTOs and query parameters. The cart service also checks business rules, for example that the chosen colour and size belong to the product and that the merged quantity stays ≤ 99.
- **`CartPricingCalculator`** is kept separate from the cart service, so the money rules can be unit tested without a database. All amounts use `BigDecimal`.
- **Configuration** through `application.yml` with environment variable overrides (database, port, CORS origins, delivery fee).

---

## Testing

The backend has **48 automated tests** (`./mvnw test`). They run against the separate `shopco_test` database, so data created while trying the app by hand does not affect them.

| Test class | What it covers |
|---|---|
| `ProductControllerTest` | Filtering, sorting, paging, product detail, related products, filter options, 404s |
| `ReviewControllerTest` | Listing and sorting reviews, creating a review, rating recalculation, validation errors, featured reviews |
| `CartControllerTest` | Creating a cart, rebuilding the cart from the design ($467 total), merging items, updating, removing, invalid promo code / colour / quantity, 404s |
| `NewsletterControllerTest` | Subscribing (email stored in lower case), duplicate email (409), invalid email |
| `CartPricingCalculatorTest` | Subtotal, discount rounding, delivery fee, empty cart |
| `GlobalExceptionHandlerTest` | The error JSON format and status codes |
| `RepositoryMappingTest` | Entities match the Flyway schema: product relations, review paging, size order, promo code lookup |
| `BackendApplicationTests` | The application context starts |

The frontend is checked with ESLint and the TypeScript compiler (`npm run lint`, `npm run build`).

---

## Scope and Notes

- **Not in scope** (the design contains only the four screens): checkout, payment, orders and user accounts.
  - **Go to Checkout** shows a short message instead.
  - The account icon in the header is decorative.
- **Fonts.** The design's fonts are commercial, so the closest free Google Fonts are used: **Archivo Black** for headings and **Plus Jakarta Sans** for body text. Both are loaded with `next/font`.
- **Images.** Not every product in the seed data had its own photo, so migration V3 reuses the supplied product photos for those products.
- **API documentation** is provided in this README. No Swagger/OpenAPI dependency was added, to keep the dependencies minimal.
