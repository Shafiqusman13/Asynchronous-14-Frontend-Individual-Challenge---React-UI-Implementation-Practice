-- 1. Tabel Users
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    role VARCHAR(20) DEFAULT 'nasabah',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabel User Profiles (Relasi 1 to 1)
CREATE TABLE user_profiles (
    id SERIAL PRIMARY KEY,
    user_id INT UNIQUE NOT NULL,
    nik VARCHAR(16) UNIQUE,
    address TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. Tabel Categories 
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    description TEXT
);

-- 4. Tabel Waste Types (Relasi 1 to Many)
CREATE TABLE waste_types (
    id SERIAL PRIMARY KEY,
    category_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    unit VARCHAR(20) NOT NULL,
    price_per_unit DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- 5. Tabel Schedules 
CREATE TABLE schedules (
    id SERIAL PRIMARY KEY,
    day_of_week VARCHAR(20) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    location VARCHAR(150) NOT NULL
);

-- 6. Tabel Deposits (Relasi 1 to Many)
CREATE TABLE deposits (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    deposit_date DATE DEFAULT CURRENT_DATE,
    total_amount DECIMAL(10, 2) DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'pending',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 7. Tabel Deposit Items (Relasi Many to Many)
CREATE TABLE deposit_items (
    id SERIAL PRIMARY KEY,
    deposit_id INT NOT NULL,
    waste_type_id INT NOT NULL,
    weight DECIMAL(8, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (deposit_id) REFERENCES deposits(id) ON DELETE CASCADE,
    FOREIGN KEY (waste_type_id) REFERENCES waste_types(id) ON DELETE CASCADE
);

-- === INSERT DATA DUMMY AWAL (Agar bisa dites di Postman) ===
INSERT INTO categories (name, description) VALUES 
('Plastik', 'Segala jenis daur ulang plastik'),
('Kertas', 'Kardus, koran, dan kertas bekas');

INSERT INTO waste_types (category_id, name, unit, price_per_unit) VALUES 
(1, 'Botol Plastik Bening (PET)', 'kg', 3000.00),
(1, 'Gelas Plastik', 'kg', 2000.00),
(2, 'Kardus Bekas', 'kg', 1500.00);