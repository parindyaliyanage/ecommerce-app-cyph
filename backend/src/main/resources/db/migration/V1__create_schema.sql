-- Lookup tables used to classify and filter products

CREATE TABLE categories (
    id   BIGSERIAL PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    slug VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE dress_styles (
    id        BIGSERIAL PRIMARY KEY,
    name      VARCHAR(80)  NOT NULL,
    slug      VARCHAR(80)  NOT NULL UNIQUE,
    image_url VARCHAR(500) NOT NULL
);

CREATE TABLE colors (
    id       BIGSERIAL PRIMARY KEY,
    name     VARCHAR(40) NOT NULL UNIQUE,
    hex_code CHAR(7)     NOT NULL
);

CREATE TABLE sizes (
    id         BIGSERIAL PRIMARY KEY,
    name       VARCHAR(20) NOT NULL UNIQUE,
    sort_order INT         NOT NULL
);

-- Products
-- rating and review_count are copies of the review aggregates, kept on the
-- product so that product lists do not need to calculate them on every request.

CREATE TABLE products (
    id             BIGSERIAL PRIMARY KEY,
    name           VARCHAR(160)   NOT NULL,
    slug           VARCHAR(160)   NOT NULL UNIQUE,
    description    TEXT           NOT NULL,
    details        TEXT           NOT NULL,
    price          NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    original_price NUMERIC(10, 2) CHECK (original_price IS NULL OR original_price > price),
    rating         NUMERIC(2, 1)  NOT NULL DEFAULT 0,
    review_count   INT            NOT NULL DEFAULT 0,
    sold_count     INT            NOT NULL DEFAULT 0,
    category_id    BIGINT         NOT NULL REFERENCES categories (id),
    dress_style_id BIGINT         NOT NULL REFERENCES dress_styles (id),
    created_at     TIMESTAMPTZ    NOT NULL DEFAULT now()
);

CREATE INDEX idx_products_category ON products (category_id);
CREATE INDEX idx_products_dress_style ON products (dress_style_id);
CREATE INDEX idx_products_price ON products (price);

CREATE TABLE product_images (
    id         BIGSERIAL PRIMARY KEY,
    product_id BIGINT       NOT NULL REFERENCES products (id) ON DELETE CASCADE,
    url        VARCHAR(500) NOT NULL,
    sort_order INT          NOT NULL DEFAULT 0
);

CREATE INDEX idx_product_images_product ON product_images (product_id);

-- Many-to-many: a product comes in many colors, a color is used by many products
CREATE TABLE product_colors (
    product_id BIGINT NOT NULL REFERENCES products (id) ON DELETE CASCADE,
    color_id   BIGINT NOT NULL REFERENCES colors (id),
    PRIMARY KEY (product_id, color_id)
);

-- Many-to-many: a product comes in many sizes, a size is used by many products
CREATE TABLE product_sizes (
    product_id BIGINT NOT NULL REFERENCES products (id) ON DELETE CASCADE,
    size_id    BIGINT NOT NULL REFERENCES sizes (id),
    PRIMARY KEY (product_id, size_id)
);

-- Reviews

CREATE TABLE reviews (
    id          BIGSERIAL PRIMARY KEY,
    product_id  BIGINT        NOT NULL REFERENCES products (id) ON DELETE CASCADE,
    author_name VARCHAR(120)  NOT NULL,
    rating      NUMERIC(2, 1) NOT NULL CHECK (rating >= 0.5 AND rating <= 5),
    comment     TEXT          NOT NULL,
    verified    BOOLEAN       NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMPTZ   NOT NULL DEFAULT now()
);

CREATE INDEX idx_reviews_product ON reviews (product_id);

-- Promo codes that can be applied to a cart

CREATE TABLE promo_codes (
    id               BIGSERIAL PRIMARY KEY,
    code             VARCHAR(40) NOT NULL UNIQUE,
    discount_percent INT         NOT NULL CHECK (discount_percent BETWEEN 1 AND 100),
    active           BOOLEAN     NOT NULL DEFAULT TRUE
);

-- Shopping cart
-- There is no login, so a cart is identified by a random UUID that the
-- browser keeps and sends with every cart request.

CREATE TABLE carts (
    id            UUID PRIMARY KEY,
    promo_code_id BIGINT      REFERENCES promo_codes (id),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- The same product in the same color and size is one row with a quantity
CREATE TABLE cart_items (
    id         BIGSERIAL PRIMARY KEY,
    cart_id    UUID   NOT NULL REFERENCES carts (id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL REFERENCES products (id) ON DELETE CASCADE,
    color_id   BIGINT NOT NULL REFERENCES colors (id),
    size_id    BIGINT NOT NULL REFERENCES sizes (id),
    quantity   INT    NOT NULL CHECK (quantity > 0),
    UNIQUE (cart_id, product_id, color_id, size_id)
);

-- Newsletter sign-ups from the "Stay up to date" banner

CREATE TABLE newsletter_subscribers (
    id         BIGSERIAL PRIMARY KEY,
    email      VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ  NOT NULL DEFAULT now()
);
