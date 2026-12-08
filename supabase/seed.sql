-- SM3 Creative - Seed current website content
-- Run AFTER schema.sql

-- Site Settings
INSERT INTO public.site_settings (
  company_name, tagline, phone_primary, phone_secondary, email, location,
  whatsapp_number, logo_url, philosophy_title, philosophy_body
) VALUES (
  'SM3 Creative',
  'Talent Harnessed Brings Forth Catastrophic Excellence.',
  '(+268) 7812 1769',
  '(+268) 7912 1769',
  'marketing@sm3-creative.com',
  'Bosco, Manzini, The Kingdom of Eswatini',
  '26878121769',
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgMTUwIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjE1MCIgZmlsbD0ibm9uZSIvPjx0ZXh0IHg9IjUwJSIgeT0iODAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSIxMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9ImJsYWNrIj5TTTM8L3RleHQ+PHRleHQgeD0iNTAlIiB5PSIxMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iYmxhY2siIGxldHRlci1zcGFjaW5nPSIwLjNlbSI+VEhFIENSRUFUSVZFIEVOVElUWTwvdGV4dD48L3N2Zz4=',
  'WE DESIGN THE FUTURE OF YOUR BRAND.',
  'SM3 Creative represents the intersection of analytical precision and unbridled creativity. We are not merely an agency; we are architects of digital perception, crafting narratives that resonate with the modern consumer while driving measurable commercial success. Our methodology is rooted in the belief that every brand has a unique pulse. We find it, we amplify it, and we ensure it resonates across the global digital landscape.'
);

-- Media Assets
INSERT INTO public.media_assets (key, title, url, alt_text, sort_order) VALUES
  ('hero', 'Hero Image', 'https://picsum.photos/seed/sm3-head-tech/1920/1080', 'Futuristic head silhouette with digital brain circuitry', 1),
  ('about', 'About Image', 'https://picsum.photos/seed/kintsugi-hand/800/800', 'Creative team workspace', 2),
  ('editorial', 'Home Editorial Image', 'https://picsum.photos/seed/editorial-office/800/1200', 'Minimalist workspace', 3),
  ('case_study_oryx', 'Oryx Restaurant', 'https://picsum.photos/seed/oryx-restaurant/800/600', 'Oryx Restaurant project', 10),
  ('case_study_braai', 'Eswatini Biggest Braai', 'https://picsum.photos/seed/biggest-braai/800/600', 'Biggest Braai event', 11),
  ('case_study_gables', 'The Gables', 'https://picsum.photos/seed/shopping-mall/800/600', 'The Gables Shopping Centre', 12),
  ('case_study_exhibition', 'Exhibition Stands', 'https://picsum.photos/seed/exhibition-booth/800/600', 'Exhibition stands design', 13),
  ('team_placeholder', 'Team Member Placeholder', 'https://picsum.photos/seed/team/400/400', 'Team member', 20),
  ('logo_main', 'Main Logo', 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgMTUwIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjE1MCIgZmlsbD0ibm9uZSIvPjx0ZXh0IHg9IjUwJSIgeT0iODAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSIxMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9ImJsYWNrIj5TTTM8L3RleHQ+PHRleHQgeD0iNTAlIiB5PSIxMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iYmxhY2siIGxldHRlci1zcGFjaW5nPSIwLjNlbSI+VEhFIENSRUFUSVZFIEVOVElUWTwvdGV4dD48L3N2Zz4=', 'SM3 Logo', 0);

-- Projects
INSERT INTO public.projects (title, tag, description, detailed_info, client, project_date, services, main_image_url, sort_order, is_published) VALUES
(
  'Oryx Restaurant',
  'Brand Identity & Interior',
  'A complete visual overhaul for Eswatini''s premium dining destination.',
  'We transformed the Oryx brand by blending traditional Eswatini aesthetics with modern luxury. The project involved a complete redesign of all branded materials, including wall murals, window treatments, custom signage, and exclusive wallpaper designs for the Gables Shopping Center location. Our goal was to create an immersive dining experience that starts the moment a guest sees the entrance.',
  'Oryx Dining Group',
  'Oct 2025',
  ARRAY['Brand Strategy', 'Interior Design', 'Print Media'],
  'https://picsum.photos/seed/oryx-restaurant/800/600',
  1,
  true
),
(
  'Eswatini Biggest Braai',
  'Event Management',
  'Managing the digital footprint of the nation''s most celebrated culinary event.',
  'For the 2026 edition of the Biggest Braai, SM3 took over full event coverage and digital strategy. We focused on high-impact photography and a social media campaign that generated record-breaking engagement. Our strategy turned the event into a trending topic across the region, successfully bridging the gap between physical attendance and digital community building.',
  'National Braai Committee',
  'Aug 2026',
  ARRAY['Social Media Strategy', 'Event Photography', 'PR Management'],
  'https://picsum.photos/seed/biggest-braai/800/600',
  2,
  true
),
(
  'The Gables',
  'Digital Footprint',
  'Strategic social media management for a premier retail hub.',
  'The Gables Shopping Center required a digital presence as vibrant as its physical location. SM3 developed a multi-channel content strategy that highlighted tenants while building the mall''s brand as a community center. Through consistent, high-quality content and targeted local advertising, we increased daily foot traffic attribution from digital channels by 35% in just six months.',
  'Eswatini Retail Properties',
  'Ongoing',
  ARRAY['Content Management', 'Paid Ads', 'Community Management'],
  'https://picsum.photos/seed/shopping-mall/800/600',
  3,
  true
),
(
  'Exhibition Stands',
  'Design & Build',
  'Architecting physical spaces that command attention and drive conversion.',
  'Our work at major regional trade fairs involved designing and constructing exhibition sections for Trade and Transport departments. These weren''t just booths; they were strategic environments designed to facilitate professional networking. We combined modular construction with high-end digital displays to create stands that were both functional and visually arresting.',
  'Dept. of Trade & Transport',
  'June 2025',
  ARRAY['Space Architecture', '3D Design', 'On-site Execution'],
  'https://picsum.photos/seed/exhibition-booth/800/600',
  4,
  true
);

-- Services
INSERT INTO public.services (title, subtitle, description, cta, color, icon_name, sort_order) VALUES
(
  'Social Media Management',
  'Build a Community',
  'Social media is a way to get your message across without constantly talking about yourself. We create a customized mix of both promotional and related content, which we blend with your brand''s personal perspectives and voice to achieve an authentic and engaging representation of who you are.',
  'BUILD A COMMUNITY ON SOCIAL MEDIA!',
  'bg-brand-blue',
  'Share2',
  1
),
(
  'Web Design & Development',
  'Premium Digital Foundation',
  'Your great website is the foundation of any successful marketing campaign. We design exclusively on the Genesis Framework, the industry leader in premium WordPress themes, allowing us to build cutting edge websites at competitive prices.',
  'BUILD A NEW BEAUTIFUL WEBSITE',
  'bg-black',
  'Code',
  2
),
(
  'Content Creation & Management',
  'Tell Your Story',
  'You are your brand. Get personal. People don''t relate to corporations. They don''t connect with companies. They connect with people. By showcasing what you''re passionate about, what''s important to you – your "why" – we tell your story.',
  'GET CONTENT TAILORED FOR YOUR BRAND!',
  'bg-brand-yellow',
  'Layout',
  3
),
(
  'Marketing Strategies',
  'The Big Picture',
  'A marketing plan is a wheel, and the best marketing strategies serve as spokes in that wheel, with all the parts working together to move your business forward. Social media, blogging, graphic design… these things all work together.',
  'GET A PERSONALIZED DIGITAL MARKETING PLAN!',
  'bg-brand-purple',
  'Zap',
  4
),
(
  'Consulting',
  'Expert Guidance',
  'We provide analysis, audits, and assessments to get your marketing up and running in the most efficient and effective way possible so that you can start seeing results and enjoying long-term benefits.',
  'USE OUR BUSINESS CONSULTING SERVICES!',
  'bg-brand-green',
  'Wand2',
  5
);

-- Clients
INSERT INTO public.clients (name, sort_order) VALUES
  ('Kingdom of Eswatini', 1),
  ('SPAR', 2),
  ('MTN', 3),
  ('TotalEnergies', 4),
  ('Mugg & Bean', 5),
  ('Galp', 6),
  ('Waterman', 7),
  ('Oryx', 8),
  ('The Gables', 9),
  ('Movie Zone', 10),
  ('Fountain', 11),
  ('Atlanta', 12);
