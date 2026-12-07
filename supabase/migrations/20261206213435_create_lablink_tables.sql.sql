/*
# LabLink: services catalog, cart, and orders

1. New Tables
- `services` — the catalog of lab equipment and services users can browse and add to cart:
  - `id` (uuid, primary key)
  - `name` (text, not null) — display name, e.g. "Microscope Booking"
  - `category` (text, not null) — booking, maintenance, training, calibration
  - `description` (text, not null)
  - `price` (numeric, not null) — price in USD
  - `unit` (text, not null) — per hour / per session / per visit
  - `duration_hours` (numeric, nullable) — estimated duration for bookings
  - `image_url` (text, nullable)
  - `created_at` (timestamp)
- `cart_items` — one row per item a signed-in user added to their cart:
  - `id` (uuid, primary key)
  - `user_id` (uuid, not null, defaults to the authenticated user)
  - `service_id` (uuid, foreign key to services)
  - `quantity` (integer, default 1)
  - `created_at` (timestamp)
- `orders` — a completed checkout with a generated receipt:
  - `id` (uuid, primary key)
  - `user_id` (uuid, not null, defaults to the authenticated user)
  - `total` (numeric, not null)
  - `receipt_number` (text, not null, unique) — human-readable receipt id
  - `created_at` (timestamp)
- `order_items` — the line items copied into an order at checkout:
  - `id` (uuid, primary key)
  - `order_id` (uuid, foreign key to orders, cascade delete)
  - `service_name` (text, not null)
  - `unit_price` (numeric, not null)
  - `quantity` (integer, not null)
2. Security
- Enable RLS on all four tables.
- `services` is public catalog data: readable by everyone (anon + authenticated).
- `cart_items`, `orders`, `order_items` are owner-scoped: authenticated users only, via auth.uid().
- Grants limited to the roles and verbs the app uses (plus service_role for diagnostics).
3. Notes
- Seed data inserts the starter catalog of lab services, idempotent on name.
- cart_items has a unique constraint on (user_id, service_id) so repeated adds increment quantity via upsert.
*/

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  category text NOT NULL,
  description text NOT NULL,
  price numeric(10, 2) NOT NULL,
  unit text NOT NULL,
  duration_hours numeric(4, 1),
  image_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  service_id uuid NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at timestamptz DEFAULT now(),
  UNIQUE (user_id, service_id)
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  total numeric(10, 2) NOT NULL,
  receipt_number text NOT NULL UNIQUE,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  service_name text NOT NULL,
  unit_price numeric(10, 2) NOT NULL,
  quantity integer NOT NULL
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON services TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON cart_items TO authenticated;
GRANT SELECT, INSERT ON orders TO authenticated;
GRANT SELECT ON order_items TO authenticated;
GRANT SELECT ON order_items TO service_role;

DROP POLICY IF EXISTS "Services are readable by everyone" ON services;
CREATE POLICY "Services are readable by everyone"
ON services FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Users can view own cart" ON cart_items;
CREATE POLICY "Users can view own cart"
ON cart_items FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can add to own cart" ON cart_items;
CREATE POLICY "Users can add to own cart"
ON cart_items FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own cart" ON cart_items;
CREATE POLICY "Users can update own cart"
ON cart_items FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can remove from own cart" ON cart_items;
CREATE POLICY "Users can remove from own cart"
ON cart_items FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own orders" ON orders;
CREATE POLICY "Users can view own orders"
ON orders FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create own orders" ON orders;
CREATE POLICY "Users can create own orders"
ON orders FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Order items visible to owner" ON order_items;
CREATE POLICY "Order items visible to owner"
ON order_items FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM orders
    WHERE orders.id = order_items.order_id
    AND orders.user_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "Order items created by owner" ON order_items;
CREATE POLICY "Order items created by owner"
ON order_items FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM orders
    WHERE orders.id = order_items.order_id
    AND orders.user_id = auth.uid()
  )
);

INSERT INTO services (name, category, description, price, unit, duration_hours) VALUES
  ('Biology Lab Session', 'booking', 'Reserved access to a fully equipped biology lab workstation with microscopes and specimen kits.', 25.00, 'per session', 2.0),
  ('Chemistry Lab Session', 'booking', 'Reserved access to a chemistry lab bench with fume hood, glassware, and reagents.', 30.00, 'per session', 2.0),
  ('Computer Lab Workstation', 'booking', 'Book a high-spec workstation with licensed engineering and design software.', 10.00, 'per hour', 1.0),
  ('Physics Lab Session', 'booking', 'Reserved access to optics, mechanics, and electronics experiment stations.', 28.00, 'per session', 2.0),
  ('Microscope Calibration', 'maintenance', 'Full calibration and alignment of optical microscopes by certified technicians.', 60.00, 'per visit', 1.5),
  ('Centrifuge Maintenance', 'maintenance', 'Preventive maintenance service including rotor balancing and safety checks.', 85.00, 'per visit', 2.0),
  ('Fume Hood Inspection', 'maintenance', 'Airflow testing, filter check, and safety certification for fume hoods.', 120.00, 'per visit', 2.0),
  ('3D Printer Servicing', 'maintenance', 'Nozzle replacement, bed leveling, and firmware update for lab 3D printers.', 45.00, 'per visit', 1.0),
  ('Lab Safety Training', 'training', 'Mandatory safety orientation covering chemical handling and emergency procedures.', 15.00, 'per person', 1.0),
  ('Equipment Operation Training', 'training', 'Hands-on training for operating specialized lab equipment safely and efficiently.', 40.00, 'per person', 2.0),
  ('Data Analysis Software Training', 'training', 'Guided workshop on the lab-licensed data analysis and visualization suite.', 35.00, 'per person', 3.0),
  ('Spectrophotometer Calibration', 'calibration', 'Wavelength accuracy and absorbance verification with certified reference materials.', 95.00, 'per visit', 1.5),
  ('pH Meter Calibration', 'calibration', 'Multi-point buffer calibration and electrode condition check.', 30.00, 'per visit', 0.5),
  ('Precision Balance Calibration', 'calibration', 'Calibration with certified weights, leveling, and drift test.', 55.00, 'per visit', 1.0)
ON CONFLICT (name) DO NOTHING;