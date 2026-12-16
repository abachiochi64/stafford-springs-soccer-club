# Stafford Springs Soccer Club — Website

A modern, responsive website developed for Stafford Springs Soccer Club (SSSC), a community youth soccer organization in Stafford, Connecticut.

The project is a complete redesign of the club's previous website, focused on improving navigation, mobile usability, accessibility, maintainability and content management.

## Project Overview

The website provides a centralized resource for players, parents, coaches, volunteers and club administrators.

A headless content management system allows club administrators to independently publish and update important information without modifying the website's source code.

## Features

### Public Website

- Responsive layouts for desktop, tablet and mobile devices
- Multi-level navigation with mobile menu support
- Club events carousel with automatic date-based sorting
- Dynamic news listing and individual article pages
- Current field conditions and availability
- Club newsletters with an automatic archive
- Scheduled site-wide announcements and emergency alerts
- PlayMetrics registration integration
- Facebook Page Plugin integration
- Sponsor displays
- Program information and downloadable resources
- Branded custom 404 page

### Content Management System

The website integrates with Sanity CMS, allowing authorized club administrators to manage:

- Club events
- News articles
- Field statuses
- Newsletters
- Website alerts

Website alerts support scheduling, expiration dates, priority levels and optional links.

Published CMS content is retrieved dynamically through the Sanity API, allowing content updates without rebuilding or redeploying the public website.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic website structure |
| CSS3 | Styling, responsive layouts and reusable components |
| JavaScript (ES6+) | Interactivity, DOM manipulation and API integration |
| Sanity CMS | Headless content management |
| GROQ | CMS data queries |
| Git | Version control |
| GitHub | Source code management |
| Netlify | Planned production hosting and deployment |

## Project Structure

```text
/
├── index.html
├── 404.html
├── README.md
├── assets/
│   ├── documents/
│   ├── icons/
│   ├── images/
│   └── logos/
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── global.css
│   ├── components.css
│   ├── pages.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── sanity.js
│   ├── carousel.js
│   ├── news.js
│   ├── all-news.js
│   ├── article.js
│   ├── portable-text.js
│   ├── field-status.js
│   ├── newsletter.js
│   ├── sponsors.js
│   ├── website-alerts.js
│   └── data/
└── pages/
    ├── about/
    ├── news/
    └── registration-info/
```

The Sanity Studio is maintained as a separate project from the public-facing website.

## Architecture

The public website is built using vanilla HTML, CSS and JavaScript without a frontend framework or build system.

The frontend retrieves published content from Sanity through its public API. Content is rendered dynamically using JavaScript, while permanent informational pages remain static.

This architecture separates content management from presentation, reduces deployment complexity and allows club administrators to manage content independently.

## Development Principles

- Semantic HTML and accessibility-conscious design
- Mobile-first considerations and responsive layouts
- Reusable CSS components and centralized design variables
- Separation of content, styling and functionality
- Safe rendering of dynamic CMS content
- Asynchronous API requests with error handling
- Graceful degradation when external services are unavailable
- Search engine metadata and social sharing configuration
- Minimal external dependencies

## Running Locally

The public website does not require package installation or a build process.

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if necessary.
4. Open `index.html` using Live Server.

Dynamic CMS content requires an internet connection and an authorized origin in the Sanity CORS configuration.

## Testing

The website has undergone local testing for:

- Responsive layouts
- Internal navigation and resource links
- CMS content rendering
- Browser console errors
- Accessibility and performance using Google Lighthouse

### Lighthouse Results

Initial local homepage audit in Chrome incognito mode:

| Category | Score |
|---|---:|
| Performance | 95 |
| Accessibility | 96 |
| Best Practices | 96 |
| SEO | 100 |

Results may vary depending on browser conditions, network performance and third-party services.

## Deployment

The public website is being prepared for deployment through Netlify with GitHub integration.

The Sanity Studio is deployed separately, allowing authorized administrators to manage website content remotely.

## Developer

**Andrew James Bachiochi**

Designed and developed for Stafford Springs Soccer Club.

## Copyright

Club branding, photographs, documents and organizational content remain subject to their respective owners' rights. No license to reuse third-party materials is granted by this repository.