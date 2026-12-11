/*
# Create inquiries table for contact form

1. New Tables
- `inquiries`: stores contact-form enquiries submitted by website visitors
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's name
  - `email` (text, not null) — visitor's email address
  - `phone` (text, optional) — visitor's phone number
  - `message` (text, not null) — the enquiry message
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `inquiries`.
- Allow `anon` + `authenticated` to INSERT only (public contact form, no sign-in).
- No SELECT/UPDATE/DELETE for anon — only the agency (service_role) can read submissions.
- Grant INSERT on `inquiries` to `anon` and `authenticated`.
*/

CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON inquiries TO anon, authenticated;
GRANT SELECT ON inquiries TO service_role;

DROP POLICY IF EXISTS "anon_insert_inquiries" ON inquiries;
CREATE POLICY "anon_insert_inquiries"
ON inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
