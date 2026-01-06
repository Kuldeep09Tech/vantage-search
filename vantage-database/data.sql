-- =============================================
-- VANTAGE EXECUTIVE SEARCH - INITIAL DATA
-- =============================================

-- IMPORTANT: This prevents Oracle from asking for "Substitution Variables" 
-- when it sees the '&' symbol in Unsplash image URLs.
SET DEFINE OFF;

-- 1. NAVBAR DATA
INSERT INTO NAVBAR_LINKS (LABEL, URL, ITEM_ORDER, IS_BUTTON) VALUES ('Why Choose Butter', '#why-butter', 1, 0);
INSERT INTO NAVBAR_LINKS (LABEL, URL, ITEM_ORDER, IS_BUTTON) VALUES ('Partner with Us', '#contact', 2, 1);

-- 2. HERO SECTION DATA
INSERT INTO HERO_CONTENT (BADGE, HEADLINE_LINE1, HEADLINE_HIGHLIGHT, HEADLINE_LINE2, DESCRIPTION, BUTTON_PRIMARY, BUTTON_SECONDARY)
VALUES ('Trusted by Elite Brands', 'Matchmakers of', 'top talent', 'and elite brands.', 
        'Finding the right talent for high-impact roles is not easy. We leverage our extensive network and deep industry expertise to make your experience a lot better.', 
        'Partner with Us', 'Explore our Process');

-- 3. SITE STATISTICS DATA
INSERT INTO SITE_STATS (STAT_VALUE, STAT_TEXT) VALUES ('41%', 'of companies reported lack of qualified applicants');
INSERT INTO SITE_STATS (STAT_VALUE, STAT_TEXT) VALUES ('>90 Days', 'Average time to fill senior leadership roles');
INSERT INTO SITE_STATS (STAT_VALUE, STAT_TEXT) VALUES ('>15x', 'Base salary is the true cost of a mis-hire');

-- 4. WHY BUTTER DATA
INSERT INTO WHY_BUTTER (TITLE, DESCRIPTION, IMAGE_URL) VALUES (
    'Proven Expertise', 
    'Our team comprises IIM Calcutta graduates (2021 batch) with deep experience at top-tier firms including Alvarez & Marsal, PwC, and Deloitte. We combine consulting rigor with operational excellence.', 
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop'
);
INSERT INTO WHY_BUTTER (TITLE, DESCRIPTION, IMAGE_URL) VALUES (
    'Deep Understanding of Business Needs', 
    'We are former operators who have been in your shoes. Having managed teams and driven business outcomes, we understand the context behind every hire.', 
    'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2000&auto=format&fit=crop'
);
INSERT INTO WHY_BUTTER (TITLE, DESCRIPTION, IMAGE_URL) VALUES (
    'Extensive Network & Data Advantage', 
    'Access to a proprietary database of 50,000+ Tier-1 B-school graduates and alumni from top consulting firms (BCG, McKinsey, Bain). Our network isn''t just broad—it''s deep.', 
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop'
);

-- 5. OUR APPROACH DATA
INSERT INTO APPROACH_STEPS (STEP_NUMBER, TITLE, DESCRIPTION, STEP_ORDER) 
VALUES ('1', 'Requirement Understanding', 'Our team of ex-consultants deeply analyzes your business context, culture, and specific role needs to create a comprehensive scorecard.', 1);
INSERT INTO APPROACH_STEPS (STEP_NUMBER, TITLE, DESCRIPTION, STEP_ORDER) 
VALUES ('2', 'Candidate Search', 'We don''t just rely on job portals. We tap into our proprietary database of 50k+ premium talent and high-trust referrals.', 2);
INSERT INTO APPROACH_STEPS (STEP_NUMBER, TITLE, DESCRIPTION, STEP_ORDER) 
VALUES ('3', 'Extensive Screening', 'Our rigorous screening framework includes detailed case studies and transcript analysis to ensure only the top 1% make it to you.', 3);

-- 6. RECENT MANDATES DATA
INSERT INTO RECENT_MANDATES (COMPANY, STATS, ROLES) VALUES ('Swiss Wealth-Tech', 'CHF 80BN+AUM', 'Core Leadership team');
INSERT INTO RECENT_MANDATES (COMPANY, STATS, ROLES) VALUES ('Food-tech Startup', 'Ex-BCG Founder', 'Growth & Performance Marketing Head');
INSERT INTO RECENT_MANDATES (COMPANY, STATS, ROLES) VALUES ('Health-Tech Unicorn', 'Flipkart-backed', 'National Sales Head & VP Roles');
INSERT INTO RECENT_MANDATES (COMPANY, STATS, ROLES) VALUES ('B2B Marketplace', 'Fruits & Vegetables', 'Head of Corporate Affairs');
INSERT INTO RECENT_MANDATES (COMPANY, STATS, ROLES) VALUES ('Tech Startup Series A', 'Accel-backed', 'VP Engineering & Head of Product');
INSERT INTO RECENT_MANDATES (COMPANY, STATS, ROLES) VALUES ('B2B Commerce Platform', 'GIC-led Series C', 'Head of Operations & Regional Lead');
INSERT INTO RECENT_MANDATES (COMPANY, STATS, ROLES) VALUES ('Cybersecurity Startup', '$20M Valuation', 'Engineering Head & Talent Lead');
INSERT INTO RECENT_MANDATES (COMPANY, STATS, ROLES) VALUES ('Crypto Exchange', '$5M+ ARR, 1.2M+ Users', 'CTO & Principal Officer');

-- 7. FOUNDERS DATA
INSERT INTO FOUNDERS (NAME, TITLE, DESCRIPTION, IMAGE_URL, LINKEDIN_URL) 
VALUES ('Harshit', 'Co-Founder', 'IIM Calcutta ''21 graduate with strategic expertise from Alvarez & Marsal and PwC. Harshit brings deep consulting rigor to talent acquisition.', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop', '#');
INSERT INTO FOUNDERS (NAME, TITLE, DESCRIPTION, IMAGE_URL, LINKEDIN_URL) 
VALUES ('Ayush Singh', 'Co-Founder', 'IIM Calcutta ''21 graduate with 4+ years of product experience at Naukri. Ayush understands the tech talent landscape inside out.', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop', '#');

-- FINAL STEP: COMMIT THE DATA
COMMIT;