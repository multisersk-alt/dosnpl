-- Social Media Links
USE dos_multi_services;

CREATE TABLE IF NOT EXISTS social_links (
    id INT AUTO_INCREMENT PRIMARY KEY,
    platform VARCHAR(50) NOT NULL UNIQUE,
    url VARCHAR(255),
    is_active TINYINT DEFAULT 1,
    display_order INT DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO social_links (platform, url, is_active, display_order) VALUES
('facebook_accounting', 'https://www.facebook.com/dospatbtl', 1, 1),
('facebook_korean', 'https://www.facebook.com/doskorean', 1, 2),
('instagram', '', 0, 3),
('youtube', '', 0, 4),
('tiktok', '', 0, 5),
('whatsapp', 'https://wa.me/9779857058707', 1, 6)
ON DUPLICATE KEY UPDATE url = VALUES(url);
