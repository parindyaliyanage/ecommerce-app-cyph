-- The seeded comments were copied from the design including their quote marks.
-- The frontend adds the quotes when it shows a review, so the stored text should not have them.
UPDATE reviews
SET comment = substring(comment FROM 2 FOR length(comment) - 2)
WHERE comment LIKE '"%"';
