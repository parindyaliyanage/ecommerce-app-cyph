-- Only six product photos are available, so products without their own photo
-- reuse the closest matching one. Replace a mapping here once its real photo exists.

UPDATE product_images pi
SET url = '/images/products/' || m.image || '.png'
FROM products p
JOIN (VALUES
    ('courage-graphic-t-shirt',   'sleeve-striped-t-shirt'),
    ('black-striped-t-shirt',     'sleeve-striped-t-shirt'),
    ('gradient-graphic-t-shirt',  't-shirt-with-tape-details'),
    ('polo-with-tipping-details', 't-shirt-with-tape-details'),
    ('one-life-graphic-t-shirt',  't-shirt-with-tape-details'),
    ('polo-with-contrast-trims',  'vertical-striped-shirt'),
    ('faded-skinny-jeans',        'skinny-fit-jeans')
) AS m(slug, image) ON m.slug = p.slug
WHERE pi.product_id = p.id;

-- The dress style cards on the home page reuse product photos as well
UPDATE dress_styles d
SET image_url = '/images/products/' || m.image || '.png'
FROM (VALUES
    ('casual', 't-shirt-with-tape-details'),
    ('formal', 'checkered-shirt'),
    ('party',  'vertical-striped-shirt'),
    ('gym',    'sleeve-striped-t-shirt')
) AS m(slug, image)
WHERE d.slug = m.slug;
