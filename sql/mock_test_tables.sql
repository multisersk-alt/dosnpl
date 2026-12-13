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
