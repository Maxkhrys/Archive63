-- ARCHIVE63 — point product images at the processed catalogue shots.
-- Run in Supabase SQL Editor after deploying (images live in /public/products).

update public.products set image='/products/leather.jpg', hover_image='/products/bomber.jpg' where product_code='ARC-001';
update public.products set image='/products/denimtrucker.jpg', hover_image='/products/darkjeans.jpg' where product_code='ARC-002';
update public.products set image='/products/bomber.jpg', hover_image='/products/leather.jpg' where product_code='ARC-003';
update public.products set image='/products/denimtrucker.jpg', hover_image='/products/leather.jpg' where product_code='ARC-004';
update public.products set image='/products/knitponcho.jpg', hover_image='/products/whitesweat.jpg' where product_code='ARC-005';
update public.products set image='/products/originaltee.jpg', hover_image='/products/blacktee.jpg' where product_code='ARC-006';
update public.products set image='/products/whitetee.jpg', hover_image='/products/whitesweat.jpg' where product_code='ARC-007';
update public.products set image='/products/blacktee.jpg', hover_image='/products/originaltee.jpg' where product_code='ARC-008';
update public.products set image='/products/darkjeans.jpg', hover_image='/products/jeansflatlay.jpg' where product_code='ARC-009';
update public.products set image='/products/blushtrousers.jpg', hover_image='/products/darkjeans.jpg' where product_code='ARC-010';
update public.products set image='/products/jeansflatlay.jpg', hover_image='/products/blushtrousers.jpg' where product_code='ARC-011';
update public.products set image='/products/darkjeans.jpg', hover_image='/products/jeansflatlay.jpg' where product_code='ARC-012';
update public.products set image='/products/orangetote.jpg', hover_image='/products/gucci.jpg' where product_code='ARC-013';
update public.products set image='/products/greycap.jpg', hover_image='/products/beanie.jpg' where product_code='ARC-014';
update public.products set image='/products/beanie.jpg', hover_image='/products/redbag.jpg' where product_code='ARC-015';
update public.products set image='/products/chronowatch.jpg', hover_image='/products/smartwatch.jpg' where product_code='ARC-016';

-- Drops: no-face retail/rail banner shots
update public.drops set image='https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80' where name='FW26 — THE COLD ARCHIVE';
update public.drops set image='https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1200&q=80' where name='THE VINTAGE VAULT';
update public.drops set image='https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80' where name='SS26 — SUN-BLEACHED';
