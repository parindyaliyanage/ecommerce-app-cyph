-- The real dress style images are now available, so the cards stop reusing product photos (see V3)
UPDATE dress_styles
SET image_url = '/images/dress-styles/' || slug || '.png';
