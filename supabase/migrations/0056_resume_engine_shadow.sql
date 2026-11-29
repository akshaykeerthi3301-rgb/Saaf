-- Jobinko — keep the résumé-engine shadow comparisons (2026-11-30, TASK-329).
--
-- Since 2026-10-15 every upload runs the new résumé engine beside the old reader ("shadow" mode) and
-- writes ONE log line of verdicts. That line lived only in Vercel's runtime logs, which expire, so the
-- evidence for switching the engine on was being thrown away (docs/gstack-runs/2026-11-29/04-plan-eng-review.md).
-- This table keeps the same line.
--
-- WHAT IS STORED: enums, booleans and numbers only — the verdict per field (same / differ / only_old /
-- only_new / neither), the parser version, how the text was read, layout and counts. NO résumé text,
-- NO field values, NO user id, NO file name. A row cannot be traced to a person.
--
-- ACCESS: RLS on with NO policy, so only the service role reads or writes it (the upload action through
-- a named function in src/lib/services/resume-shadow.ts; `npm run report:shadow` to read).
--
-- SAFE TO DEPLOY BEFORE THIS IS APPLIED: the insert fails quietly and the upload goes on.

create table if not exists resume_engine_shadow (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  parser      text not null check (char_length(parser) <= 40),
  ms          integer not null check (ms >= 0),
  source      text check (char_length(source) <= 20),
  ocr         boolean not null,
  columns     smallint,
  basis       text check (char_length(basis) <= 20),
  roles       smallint not null,
  internships smallint not null,
  flags       text[] not null default '{}',
  title       text not null check (title in ('same', 'differ', 'only_old', 'only_new', 'neither')),
  employer    text not null check (employer in ('same', 'differ', 'only_old', 'only_new', 'neither')),
  years       text not null check (years in ('same', 'differ', 'only_old', 'only_new', 'neither')),
  city        text not null check (city in ('same', 'differ', 'only_old', 'only_new', 'neither'))
);
create index if not exists resume_engine_shadow_recent on resume_engine_shadow (created_at desc);

alter table resume_engine_shadow enable row level security;  -- no policy: service role only
