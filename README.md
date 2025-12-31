# InternshipHub – Internship Portal Website (Task 2)

InternshipHub is a responsive internship listing website developed as part of **Internship Task 2**.  
The project recreates the Internship Task Document using **Node.js, Express, Nunjucks templating engine**, and static assets.

This task focuses on:
- Using a templating engine
- Proper folder structure
- Serving multiple pages through Express routes
- Separating templates and static assets

---

##  Project Features

- Multi-page internship portal
- Clean and responsive UI using **Bootstrap 5**
- Server-side rendering using **Nunjucks**
- Static assets served correctly (CSS)
- Organized project structure

---

##  Pages Included

### Home Page (`/`)
- Landing page for InternshipHub
- Navigation to Explore, View All, Contact
- Introduction to the platform

### Explore Internships (`/explore`)
- Internship cards with:
  - Company name
  - Location
  - Role
  - Short description
- Filter section for searching internships
- Apply buttons for each role

### View All Internships (`/viewall`)
- List-style display of all internships
- Filter dropdowns (Field, Type, City)
- Apply Now buttons

### Apply Page (`/apply`)
- Internship application form
- User-friendly form layout

### Contact Page (`/contact`)
- Contact form with:
  - Name
  - Email
  - Subject
  - Message
- Support contact information

---

##  Tech Stack Used

- **Node.js**
- **Express.js**
- **Nunjucks** (Templating Engine)
- **Bootstrap 5**
- HTML5
- CSS3

---

##  Project Structure
internship-task2/
│
├── src/ # Source files (development)
│ ├── templates/ # Nunjucks (.njk) templates
│ │ ├── index.njk
│ │ ├── explore.njk
│ │ ├── viewall.njk
│ │ ├── apply.njk
│ │ └── contact.njk
│ │
│ └── asset/ 
│    └── css/
│       └── style.css
│
├── docs/
│ ├── index.html
│ ├── explore.html
│ ├── viewall.html
│ ├── apply.html
│ ├── contact.html
│ └── asset/
│   └── css/
│       └── style.css
│
├── server.js 
├── package.json
├── README.md
└── screenshots/ 
    ├── home.png
    ├── explore.png
    ├── viewall.png
    ├── apply.png
    └── contact.png




