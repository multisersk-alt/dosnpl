// Main JavaScript - Navigation and Common Functions

document.addEventListener('DOMContentLoaded', function() {
  // Mobile Navigation Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      this.innerHTML = navMenu.classList.contains('active') ? '✕' : '☰';
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.innerHTML = '☰';
      });
    });
  }

  // Active Navigation Link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  console.log('DOS Multi Services website loaded successfully.');
});

// Utility Functions
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#1976d2'};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 9999;
    animation: slideIn 0.3s ease;
  `;
  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 3000);
}

// Form Validation Helper
function validateForm(form) {
  let isValid = true;
  form.querySelectorAll('[required]').forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = '#dc3545';
      isValid = false;
    } else {
      field.style.borderColor = '';
    }
  });
  return isValid;
}

// Social Icons in Footer
document.addEventListener('DOMContentLoaded', function() {
  const container = document.getElementById('footerSocial');
  if (!container) return;

  const icons = {
    facebook_accounting: '<svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>',
    facebook_korean: '<svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M22.5 6.5a2.8 2.8 0 00-2-2C18.9 4 12 4 12 4s-6.9 0-8.5.5a2.8 2.8 0 00-2 2A29 29 0 001 12a29 29 0 00.5 5.5 2.8 2.8 0 002 2C5.1 20 12 20 12 20s6.9 0 8.5-.5a2.8 2.8 0 002-2A29 29 0 0023 12a29 29 0 00-.5-5.5z"/><polygon points="10 15 15 12 10 9" fill="#fff"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path d="M19.6 6.7a4.8 4.8 0 01-3.8-4.2V2h-3.2v13.5a2.7 2.7 0 11-2.7-2.7c.3 0 .6 0 .9.1V9.5a6 6 0 00-.9-.1 6 6 0 106 6V8.9a8 8 0 004.7 1.5V7.2a4.8 4.8 0 01-1-0.5z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.7 4.3 3.8 1.6.6 2.2.7 3 .6.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.1-1.3-.1-.2-.3-.2-.6-.3z"/><path d="M12 2a10 10 0 00-8.5 15.2L2 22l4.9-1.3A10 10 0 1012 2z"/></svg>'
  };

  const labels = {
    facebook_accounting: 'Facebook - Accounting',
    facebook_korean: 'Facebook - Korean',
    instagram: 'Instagram',
    youtube: 'YouTube',
    tiktok: 'TikTok',
    whatsapp: 'WhatsApp'
  };

  fetch('api/social.php')
    .then(r => r.json())
    .then(data => {
      container.innerHTML = data.map(l => {
        const cls = l.platform.split('_')[0];
        return `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="${cls}" title="${labels[l.platform] || l.platform}" aria-label="${labels[l.platform] || l.platform}">${icons[l.platform] || ''}</a>`;
      }).join('');
    })
    .catch(() => {});
});

// Announcement Ticker
document.addEventListener('DOMContentLoaded', function() {
  const ticker = document.getElementById('tickerTrack');
  if (!ticker) return;
  fetch('api/announcements.php')
    .then(r => r.json())
    .then(data => {
      if (!data || !data.length) return;
      const items = data.map(a => {
        const link = a.link_url ? ` <a href="${a.link_url}">${a.cta_text || 'Learn More'}</a>` : '';
        return `<span class="ticker-item">${a.message}${link}</span><span class="ticker-sep">•</span>`;
      }).join('');
      ticker.innerHTML = items + items;
    })
    .catch(() => {});
});
