-- DOS Multi Services Pvt. Ltd. Database Schema
-- MySQL 8.0+ / MariaDB 10.4+
-- Import this file via phpMyAdmin on cPanel

CREATE DATABASE IF NOT EXISTS dos_multi_services CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dos_multi_services;

-- Users (Students & Admins)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    role ENUM('student', 'admin', 'teacher') DEFAULT 'student',
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    mobile VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    department VARCHAR(100),
    course VARCHAR(100),
    profile_photo VARCHAR(255),
    status ENUM('active', 'inactive', 'pending') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Team Members
CREATE TABLE team_members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    designation VARCHAR(100) NOT NULL,
    department VARCHAR(100),
    biography TEXT,
    qualification VARCHAR(255),
    experience VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    facebook VARCHAR(255),
    linkedin VARCHAR(255),
    photo VARCHAR(255),
    display_order INT DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Gallery
CREATE TABLE gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200),
    description TEXT,
    file_path VARCHAR(255) NOT NULL,
    type ENUM('image', 'video') DEFAULT 'image',
    category VARCHAR(100),
    status ENUM('published', 'draft') DEFAULT 'published',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- News
CREATE TABLE news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT,
    image VARCHAR(255),
    status ENUM('published', 'draft') DEFAULT 'published',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Testimonials
CREATE TABLE testimonials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    course VARCHAR(100),
    message TEXT NOT NULL,
    photo VARCHAR(255),
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Success Stories
CREATE TABLE success_stories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT,
    image VARCHAR(255),
    student_name VARCHAR(100),
    status ENUM('published', 'draft') DEFAULT 'published',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses
CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    department VARCHAR(100) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    duration VARCHAR(50),
    fee DECIMAL(10,2),
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Study Materials
CREATE TABLE study_materials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    department VARCHAR(100) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    file_path VARCHAR(255),
    file_type VARCHAR(50),
    category VARCHAR(100),
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Questions (Mock Tests)
CREATE TABLE questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    department ENUM('accounting', 'german', 'korean') NOT NULL,
    question_text TEXT NOT NULL,
    question_type ENUM('mcq', 'audio', 'image', 'writing', 'speaking') DEFAULT 'mcq',
    option_a VARCHAR(255),
    option_b VARCHAR(255),
    option_c VARCHAR(255),
    option_d VARCHAR(255),
    correct_option TINYINT,
    image_path VARCHAR(255),
    audio_path VARCHAR(255),
    marks INT DEFAULT 1,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Test Attempts
CREATE TABLE test_attempts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    department ENUM('accounting', 'german', 'korean') NOT NULL,
    score INT DEFAULT 0,
    total_questions INT DEFAULT 0,
    percentage DECIMAL(5,2) DEFAULT 0,
    status ENUM('in_progress', 'completed', 'evaluated') DEFAULT 'completed',
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Test Answers
CREATE TABLE test_answers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    attempt_id INT NOT NULL,
    question_id INT NOT NULL,
    selected_option TINYINT,
    text_answer TEXT,
    is_correct TINYINT DEFAULT 0,
    FOREIGN KEY (attempt_id) REFERENCES test_attempts(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- Jobs
CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(100),
    location VARCHAR(100),
    type VARCHAR(50),
    deadline DATE,
    description TEXT,
    status ENUM('active', 'closed') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Job Applications
CREATE TABLE job_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    mobile VARCHAR(20),
    cv_path VARCHAR(255),
    cover_letter TEXT,
    status ENUM('submitted', 'under_review', 'shortlisted', 'interview', 'selected', 'rejected') DEFAULT 'submitted',
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);

-- Employers
CREATE TABLE employers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(200) NOT NULL,
    contact_person VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    mobile VARCHAR(20),
    address TEXT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CRM Leads
CREATE TABLE leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    mobile VARCHAR(20),
    email VARCHAR(100),
    department VARCHAR(100),
    course VARCHAR(100),
    source VARCHAR(100),
    assigned_staff VARCHAR(100),
    followup_date DATE,
    status VARCHAR(50) DEFAULT 'New',
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact Enquiries
CREATE TABLE enquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    mobile VARCHAR(20),
    department VARCHAR(100),
    message TEXT,
    status ENUM('new', 'replied', 'closed') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Settings (Map, Social, Certificate, etc.)
CREATE TABLE settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Certificates
CREATE TABLE certificates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    department VARCHAR(50) DEFAULT 'accounting',
    score DECIMAL(5,2),
    certificate_path VARCHAR(255),
    issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Default Admin (password: Admin@123 - CHANGE AFTER INSTALL)
INSERT INTO users (role, full_name, email, password, status) VALUES 
('admin', 'Administrator', 'admin@dosnpl.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'active');

-- Default Settings
INSERT INTO settings (setting_key, setting_value) VALUES
('map_embed', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14131.558758557881!2d83.44691482186272!3d27.689804077922364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399687bcf1ee0281%3A0xa7fc60abf1568513!2sDOS%20Multi%20Services%20PVT.LTD.!5e0!3m2!1sen!2snp!4v1797125584613!5m2!1sen!2snp'),
('map_directions', 'https://maps.google.com/?q=DOS+Multi+Services+PVT.LTD,+Butwal'),
('certificate_pass_score', '50'),
('site_name', 'DOS Multi Services Pvt. Ltd.');
-- Additional tables for Mock Test System
USE dos_multi_services;

-- Mock Tests
CREATE TABLE IF NOT EXISTS mock_tests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    department ENUM('accounting', 'german', 'korean') NOT NULL,
    level VARCHAR(50),
    instructions TEXT,
    total_questions INT DEFAULT 50,
    duration_minutes INT DEFAULT 50,
    total_marks INT DEFAULT 50,
    marks_per_question DECIMAL(5,2) DEFAULT 1,
    pass_marks DECIMAL(5,2) DEFAULT 25,
    negative_marking DECIMAL(5,2) DEFAULT 0,
    selection_mode ENUM('fixed', 'random') DEFAULT 'fixed',
    randomize_options TINYINT DEFAULT 1,
    audio_replay_limit INT DEFAULT 2,
    status ENUM('draft', 'published', 'scheduled') DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Question Sections / Pools
CREATE TABLE IF NOT EXISTS question_sections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    department ENUM('accounting', 'german', 'korean') NOT NULL,
    section_name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Passages (for reading comprehension)
CREATE TABLE IF NOT EXISTS passages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    department ENUM('accounting', 'german', 'korean') NOT NULL,
    title VARCHAR(200),
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Questions (expanded)
ALTER TABLE questions 
    ADD COLUMN IF NOT EXISTS section_id INT,
    ADD COLUMN IF NOT EXISTS passage_id INT,
    ADD COLUMN IF NOT EXISTS difficulty ENUM('easy', 'medium', 'hard') DEFAULT 'medium',
    ADD COLUMN IF NOT EXISTS explanation TEXT,
    ADD COLUMN IF NOT EXISTS topic VARCHAR(100),
    ADD COLUMN IF NOT EXISTS level VARCHAR(50);

-- Test-Question mapping (for fixed selection)
CREATE TABLE IF NOT EXISTS mock_test_questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mock_test_id INT NOT NULL,
    question_id INT NOT NULL,
    display_order INT DEFAULT 0,
    FOREIGN KEY (mock_test_id) REFERENCES mock_tests(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- Test Attempt Questions (exact set assigned to student)
CREATE TABLE IF NOT EXISTS attempt_questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    attempt_id INT NOT NULL,
    question_id INT NOT NULL,
    display_order INT NOT NULL,
    option_order VARCHAR(20),
    FOREIGN KEY (attempt_id) REFERENCES test_attempts(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- Manual Evaluations
CREATE TABLE IF NOT EXISTS manual_evaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    attempt_id INT NOT NULL,
    question_id INT NOT NULL,
    marks_awarded DECIMAL(5,2) DEFAULT 0,
    feedback TEXT,
    evaluated_by INT,
    evaluated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (attempt_id) REFERENCES test_attempts(id) ON DELETE CASCADE
);

-- Default sections
INSERT INTO question_sections (department, section_name) VALUES
('accounting', 'Accounting and Manual Accounting'),
('accounting', 'Tally Prime and Swastik'),
('accounting', 'Advanced MS Excel'),
('accounting', 'Taxation and Compliance'),
('korean', 'Reading'),
('korean', 'Listening'),
('german', 'Lesen (Reading)'),
('german', 'Hören (Listening)'),
('german', 'Schreiben (Writing)'),
('german', 'Sprechen (Speaking)');
