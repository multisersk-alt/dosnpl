# DOS Multi Services Pvt. Ltd. - Educational Institute Website

## Overview
Complete frontend website for **DOS Multi Services Pvt. Ltd.**, a professional educational institute in Butwal, Nepal offering:

- NFRS Based Professional Accounting Training
- German Language (A1 to B2)
- Korean EPS-TOPIK / EPS-UBT Preparation

Built with pure **HTML5, CSS3, and Vanilla JavaScript** (no frameworks).  
Designed for future PHP/MySQL backend integration.

---

## Company Information
- **Address:** Butwal-8, Milanchowk, Rupandehi, Lumbini Province, Nepal (Opposite Siddhartha Bank)
- **Founders:** 2 Co-Founders (editable on About page)
- **Registration No.:** 290379
- **PAN:** 610280300
- **Contact:** 9857058707 | 9867507700 | Office: 071-531573
- **Email:** info@dosnpl.com
- **Website:** www.dosnpl.com

---

## Project Structure
```
dos-multi-services/
├── index.html
├── about.html
├── contact.html
├── departments.html
├── gallery.html
├── success-stories.html
├── testimonials.html
├── news.html
├── job-portal.html
├── login.html
├── register.html
├── student-dashboard.html
├── admin-dashboard.html
├── departments/
│   ├── accounting.html
│   ├── german.html
│   └── korean.html
├── mock-tests/
│   ├── accounting-test.html
│   ├── german-test.html
│   └── korean-test.html
├── study-materials/
│   ├── accounting-materials.html
│   ├── german-materials.html
│   └── korean-materials.html
├── assets/
│   └── images/
│       ├── logo-circular.jpg
│       └── logo-wide.png
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── dashboard.css
│   ├── exam.css
│   └── job-portal.css
├── js/
│   ├── main.js
│   ├── authentication.js
│   ├── student-dashboard.js
│   ├── mock-test.js
│   ├── job-portal.js
│   ├── admin-dashboard.js
│   └── crm.js
└── README.md
```

---

## Completed Phases

| Phase | Status | Features |
|-------|--------|----------|
| 1 | ✅ | Homepage, navigation, department pages, logos, founders, gallery, news, testimonials |
| 2 | ✅ | Registration, Login, Student Dashboard (sidebar, stats, demo chart) |
| 3 | ✅ | Study Materials (search + filters) + Interactive Mock Test Engine |
| 4 | ✅ | Job Portal (listings, apply form, applicant status, admin-ready) |
| 5 | ✅ | Admin Dashboard + Media Management (photo/video/YouTube previews) |
| 6 | ✅ | CRM / Leads + Content Management interfaces |
| 7 | ✅ | Documentation & Deployment Guide |

---

## How to Use (Local)
1. Download the entire `dos-multi-services` folder.
2. Open `index.html` in any modern browser.
3. All pages are linked and work offline.
4. Login / Register / Dashboards use demo data only.

---

## Backend Integration Guide

The frontend is prepared for a PHP/MySQL (or any) backend. Key points:

### Authentication
- Never store passwords in `localStorage`.
- Use secure server-side sessions or JWT.
- Registration and login forms are ready — connect them to your API.

### Data Storage
| Feature | Frontend Status | Backend Needed |
|---------|-----------------|----------------|
| Student records | Demo | Users table |
| Mock tests & answers | Demo questions | Questions + Results tables |
| Study materials | Placeholders | File storage + access control |
| Job applications | Demo | Applications + CV storage |
| CRM Leads | Demo | Leads table |
| Media / Gallery | Local previews | Server file upload |
| Content (news, banners) | Placeholders | CMS tables |

### Recommended API Endpoints (examples)
- `POST /api/register`
- `POST /api/login`
- `GET /api/student/dashboard`
- `GET /api/materials?department=`
- `POST /api/mock-test/submit`
- `GET /api/jobs`
- `POST /api/jobs/apply`
- `GET /api/admin/leads`
- `POST /api/admin/media/upload`

### Security Notes
- Protect mock test answer keys on the server.
- Restrict study material downloads to logged-in students.
- Validate all file uploads on the server.
- Use HTTPS in production.

---

## cPanel Deployment Guide

1. **Log in to cPanel**
2. Go to **File Manager** → `public_html` (or your domain folder)
3. Upload the entire `dos-multi-services` folder (or its contents)
4. If you uploaded the folder, move all files from `dos-multi-services/` into `public_html/`
5. Set permissions:
   - Folders: `755`
   - Files: `644`
6. Visit `https://yourdomain.com` — the site should load
7. For future backend:
   - Create a MySQL database in cPanel
   - Upload PHP files alongside the frontend
   - Update form actions to point to your PHP scripts

### Optional: Subdomain or Subfolder
- You can place the site in a subfolder (e.g. `public_html/dos/`) and access it via `yourdomain.com/dos/`

---

## Design System
- **Primary:** Navy Blue (`#0a2540`)
- **Secondary:** Professional Green (`#2e7d32`)
- **Background:** White
- Fully responsive (desktop, tablet, mobile)
- Clean, modern educational institute look

---

## Important Notes
- All login, registration, CRM, media uploads, and test results are **frontend demonstrations only**.
- Real security, data persistence, and file storage require a backend.
- Sample questions and leads are clearly marked as demo content.
- Logos are included and used throughout the site.

---

## Next Steps (Optional)
- Connect to PHP/MySQL backend
- Add real course content and study materials
- Replace demo questions with actual question bank
- Add real student photos and success stories
- Configure email notifications for inquiries and applications

---

**Developed for DOS Multi Services Pvt. Ltd. | 2026**  
Frontend complete and ready for backend integration.
