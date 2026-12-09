# Venkateshwara Batteries and Inverters (వేంకటేశ్వర బ్యాటరీలు మరియు ఇన్వర్టర్లు)

A simple, clean, mobile-friendly shop management dashboard with **Supabase Cloud Database (PostgreSQL)**, **Owner PIN Authentication**, and **PWA (Progressive Web App)** support.

---

## 🌟 Key Features

1. **Bilingual by Design (English + Telugu)**:
   - Every heading, field label, button, and message strictly displays English followed by Telugu in brackets: `English (తెలుగు)`.
   - Uses the official Google Font **Noto Sans Telugu** alongside **Poppins** for crisp rendering on all mobile phones, tablets, and computers.
   - All text labels are maintained in a central `LABELS` object in `app.js`.

2. **Electric & Battery Theme**:
   - High-contrast color scheme: Deep Navy/Dark Blue (`#070f1e`, `#1b263b`), Electric Yellow (`#fbbf24`), Amber/Orange (`#f59e0b`), and Crisp White (`#ffffff`).
   - Large buttons (18px-20px font, large touch targets) designed specifically for non-technical shop owners.

3. **Shop PIN Security & Supabase Auth**:
   - Clean 6-digit phone-style numeric PIN pad on entry.
   - Session stays saved automatically on the device so the owner does not have to re-type the PIN every time.
   - Dedicated **Logout (లాగ్ అవుట్)** button in the header.
   - Database Row Level Security (RLS) ensures that unauthenticated visitors have zero access to customer data.

4. **Option 1: Register New Customer (కొత్త కస్టమర్ నమోదు)**:
   - **System Date (తేదీ)**: Auto-filled in `DD-MM-YYYY` format; read-only.
   - **Customer Name & 10-digit Phone**: Required.
   - **Battery & Inverter Details**: Optional (Model, ID, Warranty).
   - **Total Price (మొత్తం ధర)**: Optional price in ₹ (decimals allowed, non-negative). Saved as NULL if left blank.
   - **Duplicate ID Detection**: Database unique constraints prevent duplicate Battery ID or Inverter ID with warning *"This ID already exists (ఈ ఐడి ఇప్పటికే ఉంది)"*.

5. **Option 2: Find Customer Details (కస్టమర్ వివరాలు వెతకండి)**:
   - Search by **Contact Number (ఫోన్ నంబర్)** or **Battery ID (బ్యాటరీ ఐడి)**.
   - Displays customer details with **Total Price (మొత్తం ధర)** formatted in Indian currency (e.g. `₹ 25,000`).
   - Direct click-to-call phone button (`tel:`).
   - **Print Details (వివరాలు ప్రింట్ చేయండి)**: Automatically formats and prints an official warranty slip including Total Price to any connected desktop/thermal printer or saves as PDF.
   - **Remove Customer (కస్టమర్ను తొలగించండి)**: Safe confirmation modal before deletion.

6. **Option 3: Pending Payments (బాకీ వివరాలు)**:
   - Tracks credit purchases and monthly instalment collections.
   - **Saved Details Screen**: Shows all credit accounts sorted newest first, with live phone search.
   - Automatic calculations: `Total Paid = sum of payments`, `Balance = Total - Total Paid`.
   - Balance displayed in red; green **Fully Paid (పూర్తిగా చెల్లించారు)** badge when cleared.
   - Add/edit payment rows with automatic overpayment validation.

7. **Option 4: Stock (స్టాక్)**:
   - Notebook-style inventory table with column headers: `Product (వస్తువు)`, `Nos (సంఖ్య)`, `Amount per Piece (ఒక్కొక్క దానికి ధర)`, `Total Amount (మొత్తం సొమ్ము)`.
   - Real-time calculation: `Total Amount = Nos x Price per Piece`.
   - **Save Table (టేబుల్ను సేవ్ చేయండి)** and **Modify Table (టేబుల్ను సవరించండి)** workflow with smart sync.

8. **Cloud Utilities (Dashboard)**:
   - **Import Old Data (పాత డేటా దిగుమతి)**: One-click migration of old records from browser localStorage into Supabase cloud without losing data.
   - **Download Backup (బ్యాకప్ డౌన్‌లోడ్)**: Generates a single Excel-compatible CSV file (with UTF-8 BOM so Telugu characters open properly in Excel) containing Customers, Pending Accounts, and Stock.

---

## 🛠️ Step-by-Step Supabase Setup Guide

### 1. Create a Free Supabase Project
1. Go to [https://supabase.com/](https://supabase.com/) and click **Start your project** (or sign in with Google/GitHub).
2. Click **New project**.
3. Enter Project Name: `Venkateshwara-Batteries`
4. Set a strong Database Password (store it in your notebook).
5. Choose Region: Select **India (Mumbai)** or **Singapore** for fastest speed.
6. Click **Create new project** and wait ~1 minute for it to start.

### 2. Run Database SQL Script
1. In your Supabase project dashboard, click on **SQL Editor** in the left sidebar.
2. Click **New query** (or green `+` button).
3. Paste the entire SQL script from Section `B` below and click **Run**.
4. You should see "Success. No rows returned". All 4 tables and RLS security policies are now created!

### 3. Create the Owner Account
1. Click **Authentication** in the left sidebar.
2. Go to **Providers** -> Click **Email** -> Toggle **OFF** "Allow new users to sign up" -> Click **Save**. (This prevents anyone else on the internet from creating accounts!).
3. Go to **Users** -> Click **Add user** -> **Create user**.
4. Enter:
   - **Email**: `owner@venkateshwara.shop` (or your chosen shop email)
   - **Password**: Your 6-digit PIN (e.g. `123456` or your chosen PIN)
   - Toggle **Auto Confirm User?**: ON
5. Click **Create user**.

### 4. Paste Keys into `config.js`
1. Go to **Project Settings** (gear icon at the bottom of the left sidebar) -> click **API**.
2. Copy **Project URL** and paste it into `SUPABASE_URL` in `config.js`.
3. Copy **anon public** key and paste it into `SUPABASE_ANON_KEY` in `config.js`.
4. Ensure `OWNER_EMAIL` in `config.js` matches the email you created in Step 3.

---

## 🗄️ Database Tables & RLS SQL

```sql
-- 1. CUSTOMERS TABLE
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    registration_date DATE NOT NULL DEFAULT CURRENT_DATE,
    customer_name TEXT NOT NULL,
    village TEXT,
    contact_number TEXT NOT NULL CHECK (contact_number ~ '^[0-9]{10}$'),
    battery_model TEXT,
    battery_id TEXT,
    battery_warranty TEXT,
    inverter_model TEXT,
    inverter_id TEXT,
    inverter_warranty TEXT,
    total_price NUMERIC CHECK (total_price >= 0)
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_customers_battery_id_unique 
ON customers (battery_id) 
WHERE battery_id IS NOT NULL AND battery_id <> '';

CREATE UNIQUE INDEX IF NOT EXISTS idx_customers_inverter_id_unique 
ON customers (inverter_id) 
WHERE inverter_id IS NOT NULL AND inverter_id <> '';

CREATE INDEX IF NOT EXISTS idx_customers_contact_number 
ON customers (contact_number);

-- 2. PENDING ACCOUNTS
CREATE TABLE IF NOT EXISTS pending_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    name TEXT NOT NULL,
    village TEXT,
    phone TEXT NOT NULL CHECK (phone ~ '^[0-9]{10}$'),
    total_amount NUMERIC(12, 2) NOT NULL CHECK (total_amount > 0),
    date_taken DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE INDEX IF NOT EXISTS idx_pending_accounts_phone 
ON pending_accounts (phone);

-- 3. PAYMENTS
CREATE TABLE IF NOT EXISTS payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    account_id UUID NOT NULL REFERENCES pending_accounts(id) ON DELETE CASCADE,
    amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
    payment_date DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE INDEX IF NOT EXISTS idx_payments_account_id 
ON payments (account_id);

-- 4. INVENTORY STOCK
CREATE TABLE IF NOT EXISTS inventory_stock (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    product TEXT NOT NULL,
    nos INTEGER NOT NULL DEFAULT 0 CHECK (nos >= 0),
    price_per_piece NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (price_per_piece >= 0),
    total_amount NUMERIC(14, 2) GENERATED ALWAYS AS (nos * price_per_piece) STORED
);

-- 5. LOGIN DEVICES & LOCATION TRACKING
ALTER DATABASE postgres SET timezone TO 'Asia/Kolkata';
ALTER ROLE authenticator SET timezone TO 'Asia/Kolkata';
ALTER ROLE authenticated SET timezone TO 'Asia/Kolkata';
ALTER ROLE anon SET timezone TO 'Asia/Kolkata';

CREATE TABLE IF NOT EXISTS public.login_devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    device_id TEXT NOT NULL,
    device_name TEXT NOT NULL,
    device_type TEXT,
    browser TEXT,
    os TEXT,
    ip_address TEXT,
    location TEXT,
    latitude NUMERIC,
    longitude NUMERIC,
    login_method TEXT DEFAULT 'Password',
    status TEXT NOT NULL DEFAULT 'logged_in' CHECK (status IN ('logged_in', 'logged_out')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    login_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_active_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    logged_out_at TIMESTAMPTZ
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_login_devices_device_id
ON public.login_devices (device_id);

CREATE INDEX IF NOT EXISTS idx_login_devices_is_active
ON public.login_devices (is_active);

CREATE INDEX IF NOT EXISTS idx_login_devices_status
ON public.login_devices (status);

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE public.login_devices TO authenticated;

-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE pending_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory_stock ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.login_devices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users full access on customers" 
ON customers FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Authenticated users full access on pending_accounts" 
ON pending_accounts FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Authenticated users full access on payments" 
ON payments FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Authenticated users full access on inventory_stock" 
ON inventory_stock FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Authenticated users full access on login_devices"
ON public.login_devices FOR ALL TO authenticated USING (true) WITH CHECK (true);
```

---

## 🚀 How to Host the Website Online for Free (Netlify Drop)

Netlify Drop is the easiest and fastest way to put this website online without writing commands:

1. Open your browser and go to [https://app.netlify.com/drop](https://app.netlify.com/drop) (create a free Netlify account).
2. Open your project folder `c:\Users\pavan\OneDrive\Desktop\my project` in Windows File Explorer.
3. Drag and drop the **my project** folder directly into the Netlify Drop browser box.
4. Netlify will deploy your website in 5 seconds and give you a free public link (e.g., `https://venkateshwara-shop.netlify.app`).
5. (Optional) In Netlify site settings, click "Change site name" to customize your link to something easy to remember, e.g. `venkateshwara-batteries.netlify.app`.

### Adding to Phone Home Screen Like a Native App (PWA)
1. On your father's Android phone or iPhone, open the Netlify link in **Google Chrome** (or Safari).
2. Tap the **3 dots menu (⋮)** in the top right corner.
3. Tap **Add to Home screen (హోమ్ స్క్రీన్‌కు జోడించండి)** or **Install app**.
4. An icon named **VBI Shop** with the battery icon will appear directly on his home screen. Tapping it opens full-screen without address bars, just like a mobile app!

---

## 🧪 Testing Checklist

- [ ] **Login Screen**: Open the site. Confirm that the PIN screen appears.
- [ ] **Wrong PIN**: Type a wrong 6-digit PIN. Confirm that the card shakes and displays *"Wrong PIN (తప్పు పిన్)"*.
- [ ] **Correct PIN**: Enter the owner PIN. Confirm that the dashboard opens and the Logout button appears in the header.
- [ ] **Register Customer with Price**: Add a customer with Name, phone, and Total Price (e.g. ₹ 25,000). Check that it saves successfully.
- [ ] **Register Customer without Price**: Add a customer leaving Total Price blank. Check that it saves successfully as NULL.
- [ ] **Duplicate ID Test**: Try saving another customer with the same Battery ID. Confirm it shows *"This ID already exists (ఈ ఐడి ఇప్పటికే ఉంది)"*.
- [ ] **Find Customer & Verify Price**: Search for both customers. Verify that the customer with a price shows `₹ 25,000` and the customer without a price shows `-`.
- [ ] **Print Details Slip**: Click **Print Details** and confirm the printable slip shows `Total Price (మొత్తం ధర): ₹ 25,000` (or `-`).
- [ ] **Download Backup**: Click **Download Backup** and open the CSV in Excel. Confirm the "Total Price" column exists.
- [ ] **Pending Payments**: Save a credit sale. Open Saved Details and confirm the balance calculation. Add a partial payment and verify the balance reduces in real time.
- [ ] **Modify Stock**: Open Stock. Type items, prices, and quantities. Click **Save Table**. Click **Modify Table** and verify that rows can be edited anytime.
- [ ] **Refresh & Multi-Device**: Refresh the browser page (confirm session remains logged in and prices persist). Open the link on your mobile phone, log in, and verify that all customer data and prices match!
