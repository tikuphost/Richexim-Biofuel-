-- ============================================================================
-- Richmount Biofuels — Hostinger Shared Business MySQL / MariaDB Schema
-- Import via Hostinger hPanel -> phpMyAdmin -> Import
-- (Tip: For pre-populated products, images, and content, export the live SQL
--  dump from Admin Dashboard -> SQL Database & Hostinger -> Download MySQL .sql)
-- ============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  iconName VARCHAR(100),
  description TEXT,
  productCount INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(255) NOT NULL,
  subCategory VARCHAR(255),
  code VARCHAR(100) NOT NULL,
  hsCode VARCHAR(100) NOT NULL,
  calorificValue VARCHAR(120),
  calorificMin DOUBLE,
  calorificMax DOUBLE,
  moisture VARCHAR(100),
  ashContent VARCHAR(100),
  bulkDensity VARCHAR(100),
  fixedCarbon VARCHAR(100),
  volatileMatter VARCHAR(100),
  particleSize VARCHAR(120),
  minOrderQty DOUBLE,
  basePriceUSD DOUBLE,
  packagingOptions LONGTEXT,
  harvestSeason VARCHAR(255),
  origin VARCHAR(255),
  applications LONGTEXT,
  description LONGTEXT,
  inStock TINYINT(1) DEFAULT 1,
  featured TINYINT(1) DEFAULT 0,
  gradeTier VARCHAR(120),
  imageUrl LONGTEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quotes (
  id VARCHAR(100) PRIMARY KEY,
  quoteNumber VARCHAR(100) NOT NULL,
  createdAt VARCHAR(64) NOT NULL,
  buyerName VARCHAR(255) NOT NULL,
  buyerCompany VARCHAR(255) NOT NULL,
  buyerEmail VARCHAR(255) NOT NULL,
  buyerPhone VARCHAR(100),
  buyerCountry VARCHAR(120),
  destinationPort VARCHAR(255),
  incoterm VARCHAR(40),
  items LONGTEXT,
  subtotalUSD DOUBLE,
  freightCostUSD DOUBLE,
  insuranceCostUSD DOUBLE,
  inspectionFeeUSD DOUBLE,
  discountUSD DOUBLE,
  totalUSD DOUBLE,
  status VARCHAR(80),
  notes LONGTEXT,
  paymentTerms VARCHAR(255),
  estimatedDeliveryWeeks INT,
  validUntil VARCHAR(64),
  assignedManager VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS certifications (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  issuer VARCHAR(255) NOT NULL,
  code VARCHAR(100) NOT NULL,
  issueDate VARCHAR(64),
  validUntil VARCHAR(64),
  accreditedBody VARCHAR(255),
  category VARCHAR(120),
  description TEXT,
  badgeCode VARCHAR(120),
  documentNumber VARCHAR(120)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS articles (
  id VARCHAR(100) PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  excerpt TEXT,
  content LONGTEXT,
  category VARCHAR(120),
  author VARCHAR(255),
  authorRole VARCHAR(255),
  date VARCHAR(64),
  readTime VARCHAR(64),
  status VARCHAR(64),
  tags LONGTEXT,
  views INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS careers (
  id VARCHAR(100) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  department VARCHAR(120),
  location VARCHAR(255),
  type VARCHAR(80),
  experience VARCHAR(120),
  description LONGTEXT,
  requirements LONGTEXT,
  responsibilities LONGTEXT,
  active TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS job_applications (
  id VARCHAR(100) PRIMARY KEY,
  jobId VARCHAR(100),
  jobTitle VARCHAR(255),
  applicantName VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(100),
  experienceYears DOUBLE,
  coverLetter LONGTEXT,
  portfolioUrl VARCHAR(500),
  submittedAt VARCHAR(64),
  status VARCHAR(80)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS inquiries (
  id VARCHAR(100) PRIMARY KEY,
  fullName VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(100),
  company VARCHAR(255),
  country VARCHAR(120),
  subject VARCHAR(500),
  message LONGTEXT,
  productInterest VARCHAR(255),
  createdAt VARCHAR(64),
  status VARCHAR(80)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS chat_sessions (
  id VARCHAR(100) PRIMARY KEY,
  contactIdentifier VARCHAR(255),
  customerName VARCHAR(255),
  customerEmail VARCHAR(255),
  customerCompany VARCHAR(255),
  customerCountry VARCHAR(120),
  status VARCHAR(64) DEFAULT 'active',
  priority VARCHAR(64) DEFAULT 'normal',
  tags LONGTEXT,
  adminNotes LONGTEXT,
  assignedAgent VARCHAR(255),
  lastMessageText LONGTEXT,
  lastMessageTime VARCHAR(64),
  unreadAdminCount INT DEFAULT 0,
  unreadCustomerCount INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS chat_messages (
  id VARCHAR(100) PRIMARY KEY,
  sessionId VARCHAR(100),
  sender VARCHAR(64),
  senderName VARCHAR(255),
  senderAvatar VARCHAR(64),
  message LONGTEXT,
  text LONGTEXT,
  timestamp VARCHAR(64),
  `read` TINYINT(1) DEFAULT 0,
  attachments LONGTEXT,
  suggestedPrompts LONGTEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS seo_metadata (
  pageKey VARCHAR(100) PRIMARY KEY,
  pageName VARCHAR(255) NOT NULL,
  title VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  keywords TEXT,
  ogTitle VARCHAR(500),
  ogDescription TEXT,
  ogImage LONGTEXT,
  twitterCard VARCHAR(64) DEFAULT 'summary_large_image',
  canonicalUrl VARCHAR(500),
  updatedAt VARCHAR(64)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS faqs (
  id VARCHAR(100) PRIMARY KEY,
  category VARCHAR(120) NOT NULL,
  question TEXT NOT NULL,
  answer LONGTEXT NOT NULL,
  tags LONGTEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS site_content (
  `key` VARCHAR(120) PRIMARY KEY,
  value LONGTEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS social_links (
  id VARCHAR(100) PRIMARY KEY,
  platform VARCHAR(64) NOT NULL,
  label VARCHAR(120) NOT NULL,
  url VARCHAR(500) NOT NULL,
  handle VARCHAR(255),
  enabled TINYINT(1) DEFAULT 1,
  sortOrder INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS media_assets (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(120) NOT NULL,
  url LONGTEXT NOT NULL,
  mimeType VARCHAR(120),
  dataUrl LONGTEXT,
  sizeBytes INT DEFAULT 0,
  createdAt VARCHAR(64) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_users (
  id VARCHAR(100) PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  displayName VARCHAR(255) NOT NULL,
  passwordHash VARCHAR(512) NOT NULL,
  role VARCHAR(64) DEFAULT 'Admin',
  createdAt VARCHAR(64) NOT NULL,
  updatedAt VARCHAR(64) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_sessions (
  tokenHash VARCHAR(128) PRIMARY KEY,
  userId VARCHAR(100) NOT NULL,
  username VARCHAR(255) NOT NULL,
  displayName VARCHAR(255) NOT NULL,
  createdAt VARCHAR(64) NOT NULL,
  expiresAt VARCHAR(64) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
