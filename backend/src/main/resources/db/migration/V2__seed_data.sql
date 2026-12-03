-- Sample data taken from the design screens.
-- Foreign keys are looked up by slug or name, so no ids are hard-coded.

INSERT INTO categories (name, slug) VALUES
    ('T-shirts', 't-shirts'),
    ('Shorts',   'shorts'),
    ('Shirts',   'shirts'),
    ('Hoodie',   'hoodie'),
    ('Jeans',    'jeans');

INSERT INTO dress_styles (name, slug, image_url) VALUES
    ('Casual', 'casual', '/images/dress-styles/casual.png'),
    ('Formal', 'formal', '/images/dress-styles/formal.png'),
    ('Party',  'party',  '/images/dress-styles/party.png'),
    ('Gym',    'gym',    '/images/dress-styles/gym.png');

INSERT INTO colors (name, hex_code) VALUES
    ('Green',  '#00C12B'),
    ('Red',    '#F50606'),
    ('Yellow', '#F5DD06'),
    ('Orange', '#F57906'),
    ('Cyan',   '#06CAF5'),
    ('Blue',   '#063AF5'),
    ('Purple', '#7D06F5'),
    ('Pink',   '#F506A4'),
    ('White',  '#FFFFFF'),
    ('Black',  '#000000'),
    ('Olive',  '#4F4631'),
    ('Forest', '#314F4A'),
    ('Navy',   '#31344F');

INSERT INTO sizes (name, sort_order) VALUES
    ('XX-Small', 1),
    ('X-Small',  2),
    ('Small',    3),
    ('Medium',   4),
    ('Large',    5),
    ('X-Large',  6),
    ('XX-Large', 7),
    ('3X-Large', 8),
    ('4X-Large', 9);

-- created_at decides "New Arrivals" and sold_count decides "Top Selling"
INSERT INTO products (name, slug, description, details, price, original_price, sold_count, category_id, dress_style_id, created_at)
SELECT v.name, v.slug, v.description, v.details, v.price, v.original_price, v.sold_count, c.id, d.id, v.created_at
FROM (VALUES
    ('T-shirt with Tape Details', 't-shirt-with-tape-details',
     'A relaxed black t-shirt finished with signature tape details on the sleeves. Soft cotton that keeps its shape wash after wash.',
     '100% cotton jersey. Regular fit. Crew neck. Machine wash cold.',
     120.00, NULL, 210, 't-shirts', 'casual', TIMESTAMPTZ '2023-09-20'),
    ('Skinny Fit Jeans', 'skinny-fit-jeans',
     'Classic blue skinny jeans with a light distressed finish. Stretch denim that moves with you all day.',
     '98% cotton, 2% elastane. Skinny fit. Five-pocket styling. Machine wash cold.',
     240.00, 300.00, 260, 'jeans', 'casual', TIMESTAMPTZ '2023-09-19'),
    ('Checkered Shirt', 'checkered-shirt',
     'A timeless checkered shirt in navy and red. Smart enough for the office, relaxed enough for the weekend.',
     '100% cotton flannel. Regular fit. Button-down front. Machine wash warm.',
     180.00, NULL, 150, 'shirts', 'formal', TIMESTAMPTZ '2023-09-18'),
    ('Sleeve Striped T-shirt', 'sleeve-striped-t-shirt',
     'A sporty raglan t-shirt with bold orange stripes and contrasting black sleeves.',
     '100% cotton. Regular fit. Raglan sleeves. Machine wash cold.',
     130.00, 186.00, 175, 't-shirts', 'gym', TIMESTAMPTZ '2023-09-17'),
    ('Vertical Striped Shirt', 'vertical-striped-shirt',
     'A green vertical striped shirt with a band collar. Lightweight and breathable for warm days.',
     '100% linen. Relaxed fit. Band collar. Hand wash recommended.',
     212.00, 265.00, 520, 'shirts', 'formal', TIMESTAMPTZ '2023-07-02'),
    ('Courage Graphic T-shirt', 'courage-graphic-t-shirt',
     'A statement orange t-shirt with a bold Courage graphic print on the front.',
     '100% cotton. Regular fit. Screen printed graphic. Wash inside out.',
     145.00, NULL, 480, 't-shirts', 'party', TIMESTAMPTZ '2023-07-01'),
    ('Loose Fit Bermuda Shorts', 'loose-fit-bermuda-shorts',
     'Relaxed denim Bermuda shorts with a light wash and frayed details.',
     '100% cotton denim. Loose fit. Knee length. Machine wash cold.',
     80.00, NULL, 450, 'shorts', 'casual', TIMESTAMPTZ '2023-06-30'),
    ('Faded Skinny Jeans', 'faded-skinny-jeans',
     'Black skinny jeans with a subtle faded wash for an easy, everyday look.',
     '98% cotton, 2% elastane. Skinny fit. Five-pocket styling. Machine wash cold.',
     210.00, NULL, 430, 'jeans', 'casual', TIMESTAMPTZ '2023-06-29'),
    ('Gradient Graphic T-shirt', 'gradient-graphic-t-shirt',
     'A white t-shirt with a vibrant gradient graphic that adds colour to any outfit.',
     '100% cotton. Regular fit. Digital print. Wash inside out.',
     145.00, NULL, 120, 't-shirts', 'party', TIMESTAMPTZ '2023-08-10'),
    ('Polo with Tipping Details', 'polo-with-tipping-details',
     'A refined polo shirt with contrast tipping on the collar and sleeves.',
     '100% cotton pique. Regular fit. Two-button placket. Machine wash cold.',
     180.00, NULL, 140, 't-shirts', 'formal', TIMESTAMPTZ '2023-08-09'),
    ('Black Striped T-shirt', 'black-striped-t-shirt',
     'A white pinstripe t-shirt with black raglan sleeves for a sporty finish.',
     '100% cotton. Regular fit. Raglan sleeves. Machine wash cold.',
     120.00, 171.00, 130, 't-shirts', 'gym', TIMESTAMPTZ '2023-08-08'),
    ('One Life Graphic T-shirt', 'one-life-graphic-t-shirt',
     'This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.',
     '100% cotton. Relaxed fit. Front and back graphic print. Wash inside out.',
     260.00, 433.00, 300, 't-shirts', 'casual', TIMESTAMPTZ '2023-08-12'),
    ('Polo with Contrast Trims', 'polo-with-contrast-trims',
     'A teal polo shirt with crisp white contrast trims on the collar and sleeves.',
     '100% cotton pique. Slim fit. Two-button placket. Machine wash cold.',
     212.00, 265.00, 110, 't-shirts', 'formal', TIMESTAMPTZ '2023-08-05')
) AS v(name, slug, description, details, price, original_price, sold_count, category_slug, style_slug, created_at)
JOIN categories c ON c.slug = v.category_slug
JOIN dress_styles d ON d.slug = v.style_slug;

-- sort_order 0 is the main image shown on product cards
INSERT INTO product_images (product_id, url, sort_order)
SELECT p.id, '/images/products/' || p.slug || '.png', 0
FROM products p;

INSERT INTO product_images (product_id, url, sort_order)
SELECT p.id, v.url, v.sort_order
FROM (VALUES
    ('one-life-graphic-t-shirt', '/images/products/one-life-graphic-t-shirt-back.png',  1),
    ('one-life-graphic-t-shirt', '/images/products/one-life-graphic-t-shirt-model.png', 2)
) AS v(product_slug, url, sort_order)
JOIN products p ON p.slug = v.product_slug;

INSERT INTO product_colors (product_id, color_id)
SELECT p.id, c.id
FROM (VALUES
    ('t-shirt-with-tape-details', 'Black'),
    ('t-shirt-with-tape-details', 'White'),
    ('skinny-fit-jeans',          'Blue'),
    ('skinny-fit-jeans',          'Black'),
    ('checkered-shirt',           'Red'),
    ('checkered-shirt',           'Blue'),
    ('sleeve-striped-t-shirt',    'Orange'),
    ('sleeve-striped-t-shirt',    'Black'),
    ('vertical-striped-shirt',    'Green'),
    ('vertical-striped-shirt',    'White'),
    ('courage-graphic-t-shirt',   'Orange'),
    ('courage-graphic-t-shirt',   'White'),
    ('loose-fit-bermuda-shorts',  'Blue'),
    ('faded-skinny-jeans',        'Black'),
    ('faded-skinny-jeans',        'Blue'),
    ('gradient-graphic-t-shirt',  'White'),
    ('gradient-graphic-t-shirt',  'Pink'),
    ('polo-with-tipping-details', 'Red'),
    ('polo-with-tipping-details', 'Purple'),
    ('black-striped-t-shirt',     'White'),
    ('black-striped-t-shirt',     'Black'),
    ('one-life-graphic-t-shirt',  'Olive'),
    ('one-life-graphic-t-shirt',  'Forest'),
    ('one-life-graphic-t-shirt',  'Navy'),
    ('polo-with-contrast-trims',  'Cyan'),
    ('polo-with-contrast-trims',  'Yellow')
) AS v(product_slug, color_name)
JOIN products p ON p.slug = v.product_slug
JOIN colors c ON c.name = v.color_name;

-- Every product comes in Small to X-Large
INSERT INTO product_sizes (product_id, size_id)
SELECT p.id, s.id
FROM products p
CROSS JOIN sizes s
WHERE s.name IN ('Small', 'Medium', 'Large', 'X-Large');

-- Jeans and shorts also come in the larger sizes
INSERT INTO product_sizes (product_id, size_id)
SELECT p.id, s.id
FROM products p
JOIN categories c ON c.id = p.category_id
CROSS JOIN sizes s
WHERE c.slug IN ('jeans', 'shorts')
  AND s.name IN ('XX-Large', '3X-Large');

INSERT INTO reviews (product_id, author_name, rating, comment, verified, created_at)
SELECT p.id, v.author_name, v.rating, v.comment, TRUE, v.created_at
FROM (VALUES
    ('one-life-graphic-t-shirt', 'Samantha D.', 4.5,
     '"I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It''s become my favorite go-to shirt."',
     TIMESTAMPTZ '2023-08-14'),
    ('one-life-graphic-t-shirt', 'Alex M.', 4.0,
     '"The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I''m quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me."',
     TIMESTAMPTZ '2023-08-15'),
    ('one-life-graphic-t-shirt', 'Ethan R.', 3.5,
     '"This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer''s touch in every aspect of this shirt."',
     TIMESTAMPTZ '2023-08-16'),
    ('one-life-graphic-t-shirt', 'Olivia P.', 4.0,
     '"As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It''s evident that the designer poured their creativity into making this t-shirt stand out."',
     TIMESTAMPTZ '2023-08-17'),
    ('one-life-graphic-t-shirt', 'Liam K.', 4.0,
     '"This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer''s skill. It''s like wearing a piece of art that reflects my passion for both design and fashion."',
     TIMESTAMPTZ '2023-08-18'),
    ('one-life-graphic-t-shirt', 'Ava H.', 4.5,
     '"I''m not just wearing a t-shirt; I''m wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter."',
     TIMESTAMPTZ '2023-08-19'),
    ('one-life-graphic-t-shirt', 'Daniel S.', 5.0,
     '"Great quality print that still looks new after many washes."',
     TIMESTAMPTZ '2023-08-10'),
    ('one-life-graphic-t-shirt', 'Mia T.', 5.0,
     '"Perfect fit and the olive colour looks even better in person."',
     TIMESTAMPTZ '2023-08-09'),
    ('one-life-graphic-t-shirt', 'Noah B.', 5.0,
     '"Soft, breathable and stylish. Ordered a second one in navy."',
     TIMESTAMPTZ '2023-08-08'),
    ('one-life-graphic-t-shirt', 'Emma W.', 5.0,
     '"The back print is my favourite part. Gets compliments every time."',
     TIMESTAMPTZ '2023-08-07'),
    ('one-life-graphic-t-shirt', 'Lucas G.', 5.0,
     '"Exactly as pictured and arrived quickly. Very happy."',
     TIMESTAMPTZ '2023-08-06'),
    ('one-life-graphic-t-shirt', 'Chloe N.', 5.0,
     '"Comfortable relaxed fit, great for everyday wear."',
     TIMESTAMPTZ '2023-08-05'),

    ('t-shirt-with-tape-details', 'Sarah M.', 5.0,
     '"I''m blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I''ve bought has exceeded my expectations."',
     TIMESTAMPTZ '2023-09-25'),
    ('t-shirt-with-tape-details', 'Ryan P.', 4.0,
     '"Nice shirt, the tape detail is subtle and well made."',
     TIMESTAMPTZ '2023-09-22'),
    ('t-shirt-with-tape-details', 'Grace L.', 5.0,
     '"Fits perfectly and the black does not fade."',
     TIMESTAMPTZ '2023-09-21'),
    ('t-shirt-with-tape-details', 'Owen J.', 4.0,
     '"Good everyday t-shirt. Slightly long but still great."',
     TIMESTAMPTZ '2023-09-21'),

    ('checkered-shirt', 'Alex K.', 5.0,
     '"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."',
     TIMESTAMPTZ '2023-09-24'),
    ('checkered-shirt', 'Henry F.', 4.0,
     '"Warm and comfortable, the colours are rich."',
     TIMESTAMPTZ '2023-09-20'),

    ('sleeve-striped-t-shirt', 'James L.', 5.0,
     '"As someone who''s always on the lookout for unique fashion pieces, I''m thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends."',
     TIMESTAMPTZ '2023-09-23'),
    ('sleeve-striped-t-shirt', 'Ella C.', 4.0,
     '"Bright colour and comfortable for workouts."',
     TIMESTAMPTZ '2023-09-19'),

    ('vertical-striped-shirt', 'Mooen K.', 5.0,
     '"As someone who values quality and comfort, Shop.co has become my go-to store. Every order arrives quickly and the clothes always look exactly like the photos."',
     TIMESTAMPTZ '2023-09-22'),
    ('vertical-striped-shirt', 'Sophia R.', 5.0,
     '"Light linen that is perfect for summer evenings."',
     TIMESTAMPTZ '2023-07-15'),
    ('vertical-striped-shirt', 'Jack D.', 5.0,
     '"Looks smart with chinos. Highly recommend."',
     TIMESTAMPTZ '2023-07-12'),

    ('skinny-fit-jeans', 'Zoe A.', 4.0,
     '"Comfortable stretch and a nice wash."',
     TIMESTAMPTZ '2023-09-21'),
    ('skinny-fit-jeans', 'Leo M.', 3.0,
     '"Runs a little small, order one size up."',
     TIMESTAMPTZ '2023-09-21'),
    ('skinny-fit-jeans', 'Ivy B.', 4.0,
     '"Good jeans for the price."',
     TIMESTAMPTZ '2023-09-22'),
    ('skinny-fit-jeans', 'Max H.', 3.0,
     '"The distressing is a bit much for me."',
     TIMESTAMPTZ '2023-09-23'),

    ('courage-graphic-t-shirt', 'Nina V.', 4.0,
     '"Bold print and great colour."',
     TIMESTAMPTZ '2023-07-10'),
    ('courage-graphic-t-shirt', 'Tom E.', 4.0,
     '"Fun shirt for parties and weekends."',
     TIMESTAMPTZ '2023-07-08'),

    ('loose-fit-bermuda-shorts', 'Ben K.', 3.5,
     '"Comfortable but quite long on me."',
     TIMESTAMPTZ '2023-07-05'),
    ('loose-fit-bermuda-shorts', 'Amy S.', 2.5,
     '"The fraying was more than I expected."',
     TIMESTAMPTZ '2023-07-04'),

    ('faded-skinny-jeans', 'Carl W.', 5.0,
     '"My new favourite pair of jeans."',
     TIMESTAMPTZ '2023-07-06'),
    ('faded-skinny-jeans', 'Lily F.', 4.0,
     '"Great fit, the fade is subtle."',
     TIMESTAMPTZ '2023-07-03'),

    ('gradient-graphic-t-shirt', 'Ruby O.', 4.0,
     '"The gradient print is beautiful."',
     TIMESTAMPTZ '2023-08-15'),
    ('gradient-graphic-t-shirt', 'Finn T.', 3.0,
     '"Nice design but the fabric is thin."',
     TIMESTAMPTZ '2023-08-14'),

    ('polo-with-tipping-details', 'Adam N.', 5.0,
     '"Smart polo that keeps its shape."',
     TIMESTAMPTZ '2023-08-13'),
    ('polo-with-tipping-details', 'Kate J.', 4.0,
     '"Nice colour and good quality pique."',
     TIMESTAMPTZ '2023-08-12'),

    ('black-striped-t-shirt', 'Sam Y.', 5.0,
     '"Great sporty look, fits true to size."',
     TIMESTAMPTZ '2023-08-12'),
    ('black-striped-t-shirt', 'Eva L.', 5.0,
     '"Love the contrast sleeves."',
     TIMESTAMPTZ '2023-08-11'),

    ('polo-with-contrast-trims', 'Paul R.', 4.0,
     '"Crisp trims and a nice slim fit."',
     TIMESTAMPTZ '2023-08-09'),
    ('polo-with-contrast-trims', 'Hana M.', 4.0,
     '"Bought it as a gift, it looked great."',
     TIMESTAMPTZ '2023-08-08')
) AS v(product_slug, author_name, rating, comment, created_at)
JOIN products p ON p.slug = v.product_slug;

-- Fill in each product's rating and review count from its reviews
UPDATE products p
SET rating       = s.average_rating,
    review_count = s.total_reviews
FROM (
    SELECT product_id, ROUND(AVG(rating), 1) AS average_rating, COUNT(*) AS total_reviews
    FROM reviews
    GROUP BY product_id
) s
WHERE p.id = s.product_id;

INSERT INTO promo_codes (code, discount_percent, active) VALUES
    ('SAVE20',    20, TRUE),
    ('WELCOME10', 10, TRUE);
