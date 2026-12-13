-- Announcements table
USE dos_multi_services;

CREATE TABLE IF NOT EXISTS announcements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    message TEXT NOT NULL,
    link_url VARCHAR(255),
    cta_text VARCHAR(50),
    priority INT DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    start_date DATE,
    end_date DATE,
    pages VARCHAR(255) DEFAULT 'all',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO announcements (message, link_url, cta_text, priority, status) VALUES
('ADMISSION OPEN – Professional Accounting Training', 'register.php', 'Apply Now', 1, 'active'),
('New Batch Starting Soon – Morning and Day Classes', 'contact.html', 'Contact Us', 2, 'active'),
('German Language A1–B2 Admission Open', 'departments/german.html', 'Learn More', 3, 'active'),
('Korean EPS-UBT Preparation Classes', 'departments/korean.html', 'Learn More', 4, 'active'),
('Limited Seats Available – Register Today!', 'register.php', 'Register', 5, 'active'),
('Visit DOS Multi Services, Butwal-8, Milanchowk', 'contact.html', '', 6, 'active'),
('Contact: 9857058707 / 9867507700', 'https://wa.me/9779857058707', 'WhatsApp', 7, 'active');
