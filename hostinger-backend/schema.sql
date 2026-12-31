-- SAI STONE HR Consultancy — Hostinger MySQL Schema
-- Import this file once inside Hostinger hPanel -> Databases -> phpMyAdmin.

CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS cms_store (
  store_key VARCHAR(64) PRIMARY KEY,
  store_value LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leads (
  id VARCHAR(64) PRIMARY KEY,
  lead_type ENUM('employer', 'candidate', 'internship', 'contact') NOT NULL,
  status ENUM('New', 'Contacted', 'Closed') NOT NULL DEFAULT 'New',
  name VARCHAR(200) NOT NULL,
  email VARCHAR(200) NOT NULL,
  phone VARCHAR(80) NOT NULL,
  summary VARCHAR(500) NOT NULL,
  fields_json LONGTEXT NOT NULL,
  cv_file_name VARCHAR(255) DEFAULT NULL,
  cv_file_path VARCHAR(500) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS erp_candidates (
  id VARCHAR(64) PRIMARY KEY,
  full_name VARCHAR(200) NOT NULL,
  trade VARCHAR(160) NOT NULL,
  nationality VARCHAR(100) DEFAULT 'Nepal',
  passport_no VARCHAR(80) DEFAULT '',
  phone VARCHAR(80) DEFAULT '',
  client_assigned VARCHAR(200) DEFAULT '',
  stage ENUM('New','Screening','Trade Tested','Interview','Visa Process','Deployed','Rejected') NOT NULL DEFAULT 'New',
  salary_aed INT NOT NULL DEFAULT 0,
  target_date VARCHAR(32) DEFAULT '',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS erp_job_orders (
  id VARCHAR(64) PRIMARY KEY,
  order_no VARCHAR(80) NOT NULL,
  client_name VARCHAR(200) NOT NULL,
  sector VARCHAR(160) NOT NULL,
  positions VARCHAR(400) NOT NULL,
  headcount_required INT NOT NULL DEFAULT 1,
  headcount_filled INT NOT NULL DEFAULT 0,
  source_country VARCHAR(100) DEFAULT 'Nepal',
  target_date VARCHAR(32) DEFAULT '',
  status ENUM('Open','In Progress','Partially Filled','Completed','On Hold') NOT NULL DEFAULT 'Open',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS erp_invoices (
  id VARCHAR(64) PRIMARY KEY,
  invoice_no VARCHAR(80) NOT NULL,
  client_name VARCHAR(200) NOT NULL,
  order_ref VARCHAR(80) DEFAULT '',
  workers_placed INT NOT NULL DEFAULT 0,
  amount_aed DECIMAL(12,2) NOT NULL DEFAULT 0,
  issue_date VARCHAR(32) DEFAULT '',
  due_date VARCHAR(32) DEFAULT '',
  status ENUM('Draft','Sent','Paid','Overdue') NOT NULL DEFAULT 'Draft',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS erp_staff (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  role VARCHAR(160) NOT NULL,
  branch ENUM('Abu Dhabi, UAE','Kathmandu, Nepal','India') NOT NULL DEFAULT 'Abu Dhabi, UAE',
  phone VARCHAR(80) DEFAULT '',
  email VARCHAR(200) DEFAULT '',
  salary_aed INT NOT NULL DEFAULT 0,
  attendance_today ENUM('Present','Leave','Absent') NOT NULL DEFAULT 'Present',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS erp_transactions (
  id VARCHAR(64) PRIMARY KEY,
  txn_date VARCHAR(32) NOT NULL,
  txn_type ENUM('Revenue','Expense') NOT NULL,
  category VARCHAR(120) NOT NULL,
  description VARCHAR(400) NOT NULL,
  amount_aed DECIMAL(12,2) NOT NULL DEFAULT 0,
  reference VARCHAR(120) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS erp_accounts (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  account_type ENUM('Bank','Cash','Petty Cash','Wallet') NOT NULL DEFAULT 'Bank',
  currency ENUM('AED','NPR','INR','USD') NOT NULL DEFAULT 'AED',
  bank_name VARCHAR(200) DEFAULT '',
  account_no VARCHAR(120) DEFAULT '',
  balance DECIMAL(14,2) NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS erp_client_payments (
  id VARCHAR(64) PRIMARY KEY,
  txn_date VARCHAR(32) NOT NULL,
  client_name VARCHAR(200) NOT NULL,
  record_type ENUM('Payment Received','Charge / Billed') NOT NULL DEFAULT 'Payment Received',
  payment_method ENUM('Cash','Cheque','Online Transfer','Bank Deposit') NOT NULL DEFAULT 'Online Transfer',
  amount_aed DECIMAL(14,2) NOT NULL DEFAULT 0,
  reference_no VARCHAR(120) DEFAULT '',
  bank_name VARCHAR(160) DEFAULT '',
  status ENUM('Cleared','Pending Clearance','Bounced') NOT NULL DEFAULT 'Cleared',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed default leadership / staff roster (idempotent)
INSERT IGNORE INTO erp_staff (id, name, role, branch, phone, email, salary_aed, attendance_today) VALUES
  ('stf-1', 'Indrajit Kumar Yadav', 'Chairman & ZIA Representative', 'Abu Dhabi, UAE', '+971 56 949 3770', 'indrajit@saistoneconsultancy.com', 0, 'Present'),
  ('stf-2', 'Kamal Kumar Yadav', 'Managing Director (Nepal)', 'Kathmandu, Nepal', '+977 9822770177', 'info@saistoneconsultancy.com', 0, 'Present'),
  ('stf-3', 'Ranjit Kumar Yadav', 'Managing Director (India)', 'India', '', 'info@saistoneconsultancy.com', 0, 'Present'),
  ('stf-4', 'Dr. Dev K. Dangol', 'General Manager', 'Abu Dhabi, UAE', '+971 56 190 0769', 'info@saistoneconsultancy.com', 0, 'Present'),
  ('stf-5', 'Monika Khadka', 'Office Manager', 'Abu Dhabi, UAE', '', 'info@saistoneconsultancy.com', 0, 'Present');
