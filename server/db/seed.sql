INSERT INTO categories (slug, name) VALUES
    ('mens-shirts', 'Mens Shirts'),
    ('womens-dresses', 'Womens Dresses'),
    ('trousers', 'Trousers'),
    ('outerwear', 'Outerwear'),
    ('shoes', 'Shoes'),
    ('accessories', 'Accessories')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (category_id, name, price, image) VALUES
    ((SELECT id FROM categories WHERE slug = 'mens-shirts'), 'Classic Black T-Shirt', 11150, 'photo/blacktshirt1.jpg'),
    ((SELECT id FROM categories WHERE slug = 'mens-shirts'), 'Oxford White Shirt', 18500, 'photo/whiteshirt1.jpg'),
    ((SELECT id FROM categories WHERE slug = 'womens-dresses'), 'Minimalist Linen Dress', 24900, 'photo/dress1.jpg'),
    ((SELECT id FROM categories WHERE slug = 'trousers'), 'Wide Leg Trousers', 21000, 'photo/trousers1.jpg'),
    ((SELECT id FROM categories WHERE slug = 'outerwear'), 'Cropped Wool Jacket', 42000, 'photo/jacket1.jpg'),
    ((SELECT id FROM categories WHERE slug = 'shoes'), 'Leather Chelsea Boots', 38900, 'photo/boots1.jpg'),
    ((SELECT id FROM categories WHERE slug = 'accessories'), 'Canvas Shoulder Bag', 14500, 'photo/bag1.jpg');

INSERT INTO product_images (product_id, image_url, sort_order) VALUES
    (1, 'photo/blacktshirt1.jpg', 0),
    (1, 'photo/blacktshirt2.jpg', 1),
    (2, 'photo/whiteshirt1.jpg', 0),
    (3, 'photo/dress1.jpg', 0),
    (4, 'photo/trousers1.jpg', 0),
    (5, 'photo/jacket1.jpg', 0),
    (6, 'photo/boots1.jpg', 0),
    (7, 'photo/bag1.jpg', 0)
ON CONFLICT (product_id, image_url) DO NOTHING;