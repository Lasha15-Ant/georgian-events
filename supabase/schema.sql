-- Run this in Supabase: SQL Editor -> New query -> Run
create table public.events (
  id             uuid primary key default gen_random_uuid(),
  category       text not null check (category in ('sport', 'culture')),
  subcategory    text not null,          -- football, rugby, concert, dance, festival, ...
  title_en       text not null,
  title_ka       text not null default '',
  description_en text not null default '',
  description_ka text not null default '',
  start          timestamptz not null,
  time_tbc       boolean not null default false,  -- true = time not known yet, show date only
  venue          text not null,
  city           text not null,
  country        char(2) not null,       -- ISO code: BE, FR, DE, NL, ...
  lat            double precision not null,
  lng            double precision not null,
  url            text,
  created_at     timestamptz not null default now()
);

-- Security: everyone can read, nobody can write through the website
alter table public.events enable row level security;

create policy "Anyone can read events"
  on public.events for select
  using (true);

-- One test event
insert into public.events
  (category, subcategory, title_en, title_ka, description_en, description_ka,
   start, venue, city, country, lat, lng)
values
  ('sport', 'football',
   'EXAMPLE: Georgia – international football match',
   'მაგალითი: საქართველოს ნაკრები – ფეხბურთის მატჩი',
   'Test event from Supabase.',
   'სატესტო ღონისძიება Supabase-დან.',
   '2027-03-26 20:45+01', 'King Baudouin Stadium', 'Brussels', 'BE', 50.8955, 4.3341);
