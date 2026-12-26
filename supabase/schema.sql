-- ============================================================
-- Farooq Noor — Polymer Engineering Portfolio & AI Career Hub
-- Run this entire script in Supabase Dashboard → SQL Editor → Run
-- ============================================================

-- Enable UUID generation
create extension if not exists pgcrypto;

-- 1. Projects & R&D Case Studies
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('Formulation', 'R&D', 'Thesis', 'CAD', 'Procurement', 'Internship')),
  year text not null default '2026',
  summary text not null,
  details text not null,
  tags text[] not null default '{}',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- 2. Work Experience & Internships
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  company text not null,
  location text not null default 'Karachi, Pakistan',
  start_date text not null,
  end_date text not null,
  summary text not null,
  highlights jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Contact / Recruitment Inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text default '',
  message text not null,
  status text not null default 'new' check (status in ('new', 'reviewed', 'replied')),
  created_at timestamptz not null default now()
);

-- 4. Persistent AI Chatbot History
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  model text,
  created_at timestamptz not null default now()
);

create index if not exists idx_chat_messages_session_created
  on public.chat_messages (session_id, created_at asc);

-- ============================================================
-- Row-Level Security (RLS)
-- ============================================================
alter table public.projects enable row level security;
alter table public.experiences enable row level security;
alter table public.inquiries enable row level security;
alter table public.chat_messages enable row level security;

-- Public read-only access for portfolio showcase
drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects"
  on public.projects for select
  using (true);

drop policy if exists "Public read experiences" on public.experiences;
create policy "Public read experiences"
  on public.experiences for select
  using (true);

-- Authenticated admins can manage projects directly if desired
drop policy if exists "Authenticated manage projects" on public.projects;
create policy "Authenticated manage projects"
  on public.projects for all
  to authenticated
  using (true)
  with check (true);

-- Public visitors can submit inquiries; server secret key or authenticated admin manages them
drop policy if exists "Public insert inquiries" on public.inquiries;
create policy "Public insert inquiries"
  on public.inquiries for insert
  with check (true);

drop policy if exists "Authenticated manage inquiries" on public.inquiries;
create policy "Authenticated manage inquiries"
  on public.inquiries for all
  to authenticated
  using (true)
  with check (true);

-- Chat messages are read/written via server API route (secret key), or allow session reads
drop policy if exists "Public insert chat messages" on public.chat_messages;
create policy "Public insert chat messages"
  on public.chat_messages for insert
  with check (true);

drop policy if exists "Public read chat messages" on public.chat_messages;
create policy "Public read chat messages"
  on public.chat_messages for select
  using (true);

-- Explicit SQL grants required on modern Supabase projects
grant usage on schema public to anon, authenticated, service_role;
grant all on public.projects, public.experiences, public.inquiries, public.chat_messages to service_role;
grant select on public.projects, public.experiences to anon, authenticated;
grant insert on public.inquiries to anon, authenticated;
grant all on public.projects, public.inquiries to authenticated;
grant select, insert, delete on public.chat_messages to anon, authenticated;

-- ============================================================
-- Seed Data from Verified CV (No CNIC, DOB, or sensitive IDs)
-- ============================================================

-- Seed projects only when empty to prevent duplicates if re-run
insert into public.projects (title, category, year, summary, details, tags, featured)
select * from (
  values
    (
      'PVC Food-Grade Label Printing & Packing Shrink Film Formulation',
      'Formulation',
      '2010–2026',
      'Developed export-quality PVC label printing shrink film while reducing unit manufacturing cost of packing-grade shrink film.',
      'Engineered and refined custom resin and additive formulations for PVC Food-Grade Label Printing Shrink Film and Packing-Grade Shrink Film at Transworld Multipurpose Industries. Achieved consistent shrinkage profiles, optical clarity, printability, and export-ready mechanical strength while lowering raw material costs for commercial packing lines.',
      array['PVC', 'Shrink Film', 'Food Grade', 'Cost Optimization', 'Export Quality'],
      true
    ),
    (
      'LDPE & LLDPE Collation / Co-extrusion Film Development',
      'Formulation',
      '2010–2026',
      'Formulated blended LDPE/LLDPE and pure LDPE collation & co-extrusion films engineered for blown-film stability and toughness.',
      'Led formulation trials and extrusion optimization for LDPE & LLDPE Collation / Co-extrusion Films as well as dedicated LDPE film grades. Tuned processing temperatures, die gaps, and haul-off speeds across 5 film extruders to balance tear resistance, seal integrity, coefficient of friction (COF), and uniform film gauge.',
      array['LDPE', 'LLDPE', 'Collation Film', 'Co-extrusion', 'Blown Film'],
      true
    ),
    (
      'Biodegradable Starch/LDPE Film (B.E. Thesis)',
      'Thesis',
      '2009',
      'Formulation, manufacturing, and degradation property evaluation of eco-friendly starch-blended LDPE films.',
      'Final-year Bachelor of Polymer Engineering thesis at Plastics Technology Centre, Karachi (PEC-accredited): "Formulation and Development of Biodegradable Starch/LDPE Based Film, Manufacturing and Evaluation of Degradation Properties." Investigated blend ratios, film processability, mechanical properties, and environmental degradation behavior.',
      array['Biodegradable', 'Starch/LDPE', 'Sustainability', 'B.E. Thesis'],
      true
    ),
    (
      'China Machinery Selection & Polymer Line Procurement (5 Visits)',
      'Procurement',
      'Industrial',
      'Completed 5 technical visits to China covering blown film extruders, mixers, slitters, PVC Rigid & Soft Calender lines, and PVC Cast Extrusion.',
      'Represented Transworld Multipurpose Industries across 5 technical procurement missions to China. The first 3 consecutive visits focused on vendor capability evaluations, machine trials, output verification, and specification negotiations for new blown film extruders, industrial resin mixers, and slitting equipment. The last 2 visits focused specifically on PVC Rigid Calender Line, PVC Soft Calender Line, and PVC Cast Extrusion technologies.',
      array['China Procurement', 'Blown Film Extruders', 'PVC Rigid Calender', 'PVC Soft Calender', 'PVC Cast Extrusion'],
      true
    ),
    (
      'Wood Polymer Composites (WPC) Plant Feasibility Report',
      'R&D',
      '2009',
      'Comprehensive technical and economic feasibility study for setting up a Wood Polymer Composites manufacturing facility.',
      'Prepared an end-to-end engineering feasibility report covering raw material sourcing, compounding formulations, extrusion line requirements, plant layout considerations, production capacity estimates, and market viability for Wood Polymer Composites (WPC).',
      array['WPC', 'Feasibility Study', 'Plant Planning', 'Composites'],
      false
    ),
    (
      'Plastic Component Mold Design in AutoCAD (2D & 3D)',
      'CAD',
      '2009',
      'Detailed 2D and 3D CAD mold design layout for precision plastic component manufacturing.',
      'Designed cavity/core layouts, runner considerations, and dimensional tolerances for a plastic component mold using AutoCAD (2D & 3D). Demonstrated manufacturability-focused mold layout skills aligned with injection molding best practices.',
      array['AutoCAD 2D/3D', 'Mold Design', 'Injection Molding', 'CAD'],
      false
    ),
    (
      'PVC Pipe Compounding & Quality Testing (Pelikan Pipe)',
      'Internship',
      '2008',
      'One-month industrial internship focused on compounding, extrusion manufacturing, and QA testing of PVC pipes.',
      'Completed hands-on industrial training at Pelikan Pipe (Civic Pipe) in August 2008, supporting PVC resin compounding, pipe manufacturing line observation, and standardized physical quality testing procedures.',
      array['PVC Pipes', 'Compounding', 'Quality Control', 'Internship'],
      false
    )
) as seed(title, category, year, summary, details, tags, featured)
where not exists (select 1 from public.projects);

-- Seed experiences only when empty
insert into public.experiences (role, company, location, start_date, end_date, summary, highlights, sort_order)
select * from (
  values
    (
      'Production Engineer (R&D)',
      'Transworld Multipurpose Industries',
      'Karachi, Pakistan',
      'May 2, 2010',
      'Present (2026)',
      'Leading R&D formulations, blown film plant operations, maintenance of 5 extruders, quality testing lab, and production planning.',
      '[
        "Formulations: PVC Food-Grade Label Printing Shrink Film, Packing-Grade Shrink Film, LDPE & LLDPE Collation / Co-extrusion Film, and LDPE Collation / Co-extrusion Film.",
        "Blown Film Operations: Full plant operation & monitoring; maintenance and timely troubleshooting of 5 label printing film extruders; complete documentation and record keeping.",
        "Quality Testing Lab: Tensile (force, strength, elongation), Tear, Peel (printed & lamination), Coefficient of Friction (COF), Shrink, Seal, Thickness, and physical material testing for PVC, PE, Alu, PET & BOPP films.",
        "Production & Planning: Daily, monthly & yearly production planning, data analysis, and statistical reporting for management."
      ]'::jsonb,
      1
    ),
    (
      'Production Engineer',
      'Brother Industries (Dux)',
      'Karachi, Pakistan',
      'Feb 1, 2010',
      'April 30, 2010',
      'Managed production planning, material reconciliation, and injection molding troubleshooting.',
      '[
        "Planned and tracked daily, monthly, and yearly production targets.",
        "Executed monthly material reconciliation from inward raw materials to outward finished goods.",
        "Performed injection molding line troubleshooting to minimize defects and downtime."
      ]'::jsonb,
      2
    ),
    (
      'Polymer Engineering Intern',
      'Pelikan Pipe (Civic Pipe)',
      'Karachi, Pakistan',
      'Aug 2008',
      'Aug 2008',
      'One-month industrial internship in PVC pipe compounding, manufacturing, and quality testing.',
      '[
        "Gained hands-on exposure to PVC resin compounding and pipe extrusion manufacturing.",
        "Assisted with routine quality testing and compliance checks of finished PVC pipes."
      ]'::jsonb,
      3
    )
) as seed(role, company, location, start_date, end_date, summary, highlights, sort_order)
where not exists (select 1 from public.experiences);
