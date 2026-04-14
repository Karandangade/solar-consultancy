const fs = require('fs');

const slides = [
    {
        title: "Slide 1: Prakash Solar Energy",
        subtitle: "Complete CMS and Solar Estimation Platform",
        bullets: [
            "Project Presentation & Technical Overview",
            "A Comprehensive Node.js & MySQL Solution",
            "Empowering Sustainable Energy Adoption"
        ],
        notes: "Welcome to the official presentation for the Prakash Solar Energy platform. This comprehensive document outlines our business objectives, technological architecture, core features, and system workflows. It serves as an in-depth guide to understanding how our platform bridges the gap between clean energy providers and end consumers."
    },
    {
        title: "Slide 2: Executive Summary",
        subtitle: "Empowering Clean Energy Adoption",
        bullets: [
            "Dual-purpose web application for customer engagement and content management.",
            "Integrates a dynamic Solar Calculator for instant cost and ROI estimates.",
            "Facilitates lead generation through automated enquiry systems.",
            "Scalable architecture designed for modern energy business needs."
        ],
        notes: "The executive summary highlights the core purpose of the project. It acts as a powerful marketing and sales tool for the business owner, whilst giving the end user full transparency into the costs and benefits of transitioning to solar power."
    },
    {
        title: "Slide 3: Introduction to Solar Energy",
        subtitle: "The Future of Power Generation",
        bullets: [
            "Solar power provides a clean, infinite, and sustainable energy source.",
            "Reduces reliance on the traditional fossil-fuel grid.",
            "Lowers long-term electricity costs for homes and businesses.",
            "Provides energy security and minimizes carbon footprint."
        ],
        notes: "Before diving into the platform, we establish the 'why'. Solar energy isn't just an environmentally friendly option; it's a long-term financial investment that ensures energy security against rising grid prices."
    },
    {
        title: "Slide 4: About Prakash Solar Energy",
        subtitle: "Pioneering Renewable Excellence",
        bullets: [
            "Established leader in solar installations across multiple sectors.",
            "Proven track record with hundreds of completed projects.",
            "Focuses on transparency, efficiency, and customer satisfaction."
        ],
        notes: "Here we introduce the company itself. The platform reflects their established reputation by providing a professional, polished portal that highlights their vast experience."
    },
    {
        title: "Slide 5: Our Vision & Mission",
        subtitle: "Democratizing Access to Clean Power",
        bullets: [
            "Vision: To be the leading facilitator of India's sustainable energy future.",
            "Mission: To deliver affordable, high-efficiency solar solutions.",
            "Focus on long-term performance guarantees and transparent pricing."
        ],
        notes: "The vision and mission elements are built directly into the platform's 'About Us' CMS module, allowing the administrative team to continuously update their corporate messaging."
    },
    {
        title: "Slide 6: The Problem Statement",
        subtitle: "Hurdles in Solar Adoption",
        bullets: [
            "Customers lack immediate, personalized estimates for solar installation costs.",
            "Businesses struggle to manage diverse leads and sales pipelines efficiently.",
            "Static websites fail to engage users or convey complex ROI algorithms."
        ],
        notes: "The problem statement defines exactly why this application was built. Traditional websites are static, requiring users to call for any basic pricing data, which leads to a massive drop-off in potential leads."
    },
    {
        title: "Slide 7: Proposed Solution: The Platform",
        subtitle: "An Interactive, Data-Driven Hub",
        bullets: [
            "A dynamically rendered web platform powered by Node.js.",
            "Features real-time calculator logic using backend administrative variables.",
            "Includes a full Content Management System (CMS) for instant website updates."
        ],
        notes: "Our solution is a two-sided platform. The front-end serves as a dynamic brochure and calculation tool, while the back-end serves as the brain, giving the business owner absolute control over the platform's data."
    },
    {
        title: "Slide 8: Key Objectives of the App",
        subtitle: "Drive Leads, Educate Users",
        bullets: [
            "Increase user engagement through interactive UI elements like calculators.",
            "Automate customer communications (e.g., email confirmations via Nodemailer).",
            "Provide the admin with zero-code update capabilities for website content."
        ],
        notes: "These objectives guided the development. Every feature, from the dynamic homepage slider to the secure admin login, was built specifically to either increase lead capture or simplify business operations."
    },
    {
        title: "Slide 9: Target Audience & Market",
        subtitle: "Who We Serve",
        bullets: [
            "Residential Homeowners looking to cut electricity bills.",
            "Commercial & Industrial entities needing large-scale power autonomy.",
            "Government and Educational institutions requiring sustainable infrastructure."
        ],
        notes: "The platform's portfolio and services sections are compartmentalized exactly to cater to these three distinct groups, allowing users to filter projects that match their specific needs."
    },
    {
        title: "Slide 10: Why Choose Us?",
        subtitle: "Defining Our Competitive Edge",
        bullets: [
            "End-to-end solar solutions: Consultation, Installation, Maintenance.",
            "Dynamic pricing models transparently calculating available government subsidies.",
            "Proven ROI matrices built directly into the customer-facing experience."
        ],
        notes: "This unique selling proposition (USP) is visually represented on the homepage. The 'Why Choose Us' section is entirely CMS-driven, allowing the business to pivot its marketing strategy effortlessly."
    },
    {
        title: "Slide 11: Core Services: Rooftop Solar",
        subtitle: "Customized Systems for Buildings",
        bullets: [
            "Designed for residential homes and commercial office spaces.",
            "Grid-tied and Off-grid systems tailored to local infrastructure.",
            "Backed by a 25-year structural and performance warranty."
        ],
        notes: "The Rooftop Solar service is the bread and butter of the company. The platform details these offerings with high-quality uploaded imagery managed directly by the admin."
    },
    {
        title: "Slide 12: Core Services: Ground Mounted",
        subtitle: "Utility-Scale Solar Farms",
        bullets: [
            "High-efficiency panels configured for max exposure on open land.",
            "Ideal for heavy industrial applications or power pooling.",
            "Easily expandable modular arrays."
        ],
        notes: "For industrial clients navigating the site, the ground-mounted service outlines heavy-duty solutions. The platform allows admins to highlight specific 'mega-projects' under this category."
    },
    {
        title: "Slide 13: Core Services: O&M",
        subtitle: "Operations and Maintenance",
        bullets: [
            "24/7 monitoring and performance analytics.",
            "Scheduled panel cleaning and structural safety inspections.",
            "Emergency support and rapid inverter replacement."
        ],
        notes: "Post-installation support is crucial. The O&M service offering ensures customers that Prakash Solar Energy is a lifelong partner, not just a one-time vendor."
    },
    {
        title: "Slide 14: Project Portfolio Showcase",
        subtitle: "Documenting Success Stories",
        bullets: [
            "Categorized galleries: Residential, Commercial, Healthcare, Government.",
            "Visual proof of concept with high-resolution site photography.",
            "Categorization helps users find relatable benchmarks."
        ],
        notes: "The CMS contains a dedicated 'Projects' manager where new installations are regularly uploaded. This keeps the website fresh and provides SEO benefits through continuously changing content."
    },
    {
        title: "Slide 15: Platform Features: End-User Perspective",
        subtitle: "Engaging, Seamless, Informative",
        bullets: [
            "Responsive UI scaling flawlessly from mobile to desktop screens.",
            "Dynamic Hero Videos providing instant visual hook.",
            "Interactive FAQ section addressing common solar myths.",
            "One-click 'Get in Touch' and enquiry generation."
        ],
        notes: "From the second a user lands on the page, the goal is retention. The use of EJS allows dynamic data (like total 'energy saved') to render instantly, proving the company's legitimacy."
    },
    {
        title: "Slide 16: Platform Features: Administrator Perspective",
        subtitle: "Total Control, Zero Coding",
        bullets: [
            "Secure session-based login with OTP-based password recovery.",
            "CRUD (Create, Read, Update, Delete) interfaces for all visual assets.",
            "Lead tracking table displaying all recent user direct messages.",
            "History logs tracking pricing and subsidy variable changes."
        ],
        notes: "The admin dashboard is the command center. With express-session managing authentication, the business owner safely manipulates the public website's database without touching a single line of code."
    },
    {
        title: "Slide 17: Interactive Solar Calculator",
        subtitle: "The Flagship Feature",
        bullets: [
            "Users input merely their Monthly Bill (₹) and Pincode.",
            "System calculates required System Size (kW) instantly.",
            "Generates approximate Roof Area required in square feet/meters."
        ],
        notes: "This is the core conversion tool. Instead of asking users to understand kW capacities, the tool intelligently reverses the math starting from a dollar/rupee amount the user is familiar with (their bill)."
    },
    {
        title: "Slide 18: Solar Calculator: Cost & ROI",
        subtitle: "Transparent Financial Modeling",
        bullets: [
            "Calculates Total Gross Cost based on live admin cost-per-kW variables.",
            "Applies tiered governmental subsidies based on calculated system size.",
            "Displays projected Monthly EMI based on live interest tenure constraints.",
            "Outputs projected ROI timeline and payback periods."
        ],
        notes: "Transparency builds trust. By dynamically pulling variables from the 'solar_settings' table, the output is always accurate to the current market rate, mitigating awkward sales conversations later."
    },
    {
        title: "Slide 19: Lead Generation Engine",
        subtitle: "Capturing and Nurturing Prospects",
        bullets: [
            "Integrated contact forms routed directly to the MySQL database.",
            "Automated Nodemailer response ensuring the user feels heard.",
            "Admins view all leads in a tabular dashboard for easy follow-up."
        ],
        notes: "A beautiful website is useless without conversion. The lead engine captures user data securely, acknowledges them via email, and logs their details for the sales team, completing the CRM loop."
    },
    {
        title: "Slide 20: Technology Stack: Frontend",
        subtitle: "EJS & Vanilla Excellence",
        bullets: [
            "EJS (Embedded JavaScript) for powerful server-side HTML rendering.",
            "Vanilla CSS and JavaScript for lightning-fast DOM manipulation.",
            "Responsive design paradigms utilizing standard media queries."
        ],
        notes: "EJS was chosen specifically for its seamless integration with Express. It allows us to inject MySQL database records directly into HTML templates before they even reach the user's browser."
    },
    {
        title: "Slide 21: Technology Stack: Backend Environment",
        subtitle: "Node.js & Express.js",
        bullets: [
            "Node.js runtime for fast, non-blocking asynchronous operations.",
            "Express.js framework for clean, semantic API routing.",
            "Middleware integration: body-parser, express-session, express-fileupload."
        ],
        notes: "The backend represents a modern standard in JavaScript web development. The use of robust middleware handles complex operations like multipart file uploads for the CMS flawlessly."
    },
    {
        title: "Slide 22: Tech Stack: Database Management",
        subtitle: "Relational Data via MySQL",
        bullets: [
            "MySQL relational database prioritizing data integrity.",
            "Promisified queries (util.promisify) enabling clean async/await syntax.",
            "Strictly normalized schema prevents data redundancy."
        ],
        notes: "MySQL provides the structure required for a CMS. The custom async/await wrapper around the traditional MySQL driver ensures our route controllers remain highly readable and free of 'callback hell'."
    },
    {
        title: "Slide 23: Application Architecture (MVC)",
        subtitle: "Model-View-Controller Paradigm",
        bullets: [
            "Controllers (Routes/Admin & Routes/User) handle business logic.",
            "Views (EJS files) handle presentation.",
            "Models (Database Schema) handle data state.",
            "Public folder strictly routes static assets (CSS, Images)."
        ],
        notes: "Following MVC principles ensures the codebase remains maintainable. If a new developer is onboarded, they can instantly identify where routing logic ends and visual rendering begins."
    },
    {
        title: "Slide 24: Database Schema Design",
        subtitle: "15-Table Normalized Structure",
        bullets: [
            "Delineated tables for 'About', 'Contact', 'Services', and 'Projects'.",
            "Dedicated 'Admin' table holding bcrypt-hashed credentials.",
            "Tracker tables like 'solar_settings_history' for auditing.",
            "Relates interconnected components like 'Project' and 'Hero Banners'."
        ],
        notes: "The database isn't just a basic data dump. It's sophisticated enough to track setting histories, meaning if an admin accidentally corrupts the pricing calculator, historical data is retained."
    },
    {
        title: "Slide 25: Admin CMS: Media Management",
        subtitle: "Rich Content Control",
        bullets: [
            "express-fileupload captures multimedia requests securely.",
            "Generates unique filenames (timestamps) to prevent cache and overwrite collsions.",
            "Safely stores high-resolution `.avif`, `.jpg`, and `.mp4` payloads."
        ],
        notes: "Media handling is usually a point of failure in custom apps. Here, utilizing timestamp-indexed file naming alongside secure routing ensures the public `/uploads` folder remains clean and optimized."
    },
    {
        title: "Slide 26: Security & Authentication",
        subtitle: "Fortified Access Controls",
        bullets: [
            "Session validation middleware checks requests before triggering Admin routes.",
            "Nodemailer generates secure 6-digit OTP tokens for forgot-password flows.",
            "OTP validation relies on strict timestamp expiry windows (5 minutes)."
        ],
        notes: "Security is paramount since the admin portal controls live pricing parameters. The implementation of time-gated, email-delivered OTPs provides a modern two-factor safety net for account recovery."
    },
    {
        title: "Slide 27: System Workflows: Public Users",
        subtitle: "The Acquisition Journey",
        bullets: [
            "1. User arrives on dynamically populated Homepage.",
            "2. Explores educational FAQ and Project portfolios.",
            "3. Uses the Solar Calculator to determine tailored financial ROI.",
            "4. Submits an enquiry form directly attached to their specific interests."
        ],
        notes: "The user journey is strategically mapped to channel users from passive exploration into active engagement through the calculator, culminating in a highly qualified lead submission."
    },
    {
        title: "Slide 28: System Workflows: Administrators",
        subtitle: "The Management Loop",
        bullets: [
            "1. Admin logs in securely to the Dashboard.",
            "2. Reviews new user enquiries in the 'Messages' table.",
            "3. Adjusts 'Solar Settings' pricing if market subsidies or costs change.",
            "4. Uploads images of newly completed portfolio projects."
        ],
        notes: "The admin journey minimizes administrative overhead. Instead of emailing developers to change text or prices, the admin resolves operational updates in under five minutes natively."
    },
    {
        title: "Slide 29: Future Enhancements",
        subtitle: "Scaling the Platform",
        bullets: [
            "Integration with mapping APIs (Google Maps API) for exact roof plotting.",
            "Implementation of a Payment Gateway (Razorpay/Stripe) for deposit collection.",
            "User accounts allowing clients to track their installation progress."
        ],
        notes: "While the current platform is feature-rich, the architecture allows for seamless scaling. Future phases could transition the site from a brochure/lead-gen tool into a full customer-lifecycle portal."
    },
    {
        title: "Slide 30: Conclusion & Q&A",
        subtitle: "Powering Tomorrow, Today",
        bullets: [
            "Prakash Solar Energy Web Application bridges the gap between complex energy math and customer comprehension.",
            "Empowers businesses with complete, secure administrative autonomy.",
            "Built on a robust, scalable Node.js and MySQL architecture.",
            "Thank You for your time. Are there any questions?"
        ],
        notes: "We conclude this presentation by reiterating the core triumphs of the platform: it simplifies the user experience while supercharging administrative capabilities. Thank you for viewing."
    }
];

let htmlContent = `
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset="utf-8">
<title>Prakash Solar Energy Presentation</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; }
  .page { page-break-after: always; padding: 40px; min-height: 800px; display: block; clear: both; }
  h1.slide-title { color: #f39c12; font-size: 32pt; border-bottom: 3px solid #f39c12; padding-bottom: 15px; margin-bottom: 20px; }
  h2.slide-subtitle { color: #2c3e50; font-size: 20pt; margin-bottom: 30px; font-weight: normal; }
  ul.slide-content { font-size: 18pt; line-height: 2.0; color: #34495e; padding-left: 40px; }
  li { margin-bottom: 25px; }
  .speaker-notes { margin-top: 80px; padding: 25px; background-color: #f8f9fa; border-left: 6px solid #2980b9; font-size: 14pt; color: #555; }
  .speaker-notes strong { font-size: 16pt; color: #2980b9; margin-bottom: 10px; display:inline-block; }
  .slide-footer { margin-top: 60px; padding-top: 20px; font-size: 11pt; color: #bdc3c7; text-align: right; border-top: 1px solid #eee; }
  .cover-page { text-align: center; padding-top: 200px; page-break-after: always; min-height: 800px; }
  .cover-title { font-size: 52pt; color: #e67e22; font-weight: bold; margin-bottom: 20px;}
  .cover-subtitle { font-size: 28pt; color: #34495e; margin-bottom: 80px; text-transform: uppercase; letter-spacing: 2px;}
</style>
</head>
<body>
`;

htmlContent += `
<div class="cover-page">
    <div class="cover-title">Prakash Solar Energy</div>
    <div class="cover-subtitle">Project Presentation & Technical Report</div>
    <div style="font-size: 18pt; color: #7f8c8d; margin-top: 150px;">Complete 30-Page Walkthrough inside Microsoft Word</div>
    <div style="font-size: 14pt; color: #95a5a6; margin-top: 20px;">Architecture, Features, Interfaces, and Future Scope</div>
</div>
`;

slides.forEach((slide, index) => {
    htmlContent += `
    <div class="page">
        <h1 class="slide-title">${slide.title}</h1>
        ${slide.subtitle ? `<h2 class="slide-subtitle">${slide.subtitle}</h2>` : ''}
        <ul class="slide-content">
            ${slide.bullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
        <div class="speaker-notes">
            <strong>Speaker Notes:</strong><br><br>
            ${slide.notes}
        </div>
        <div class="slide-footer">Prakash Solar Energy Project | Slide ${index + 1}</div>
    </div>
    `;
});

htmlContent += `</body></html>`;

fs.writeFileSync('d:/SOLAR PLANT/Prakash_solar_energy/Prakash_Solar_Presentation.doc', htmlContent, 'utf-8');
console.log("30-Page Presentation document generated successfully in Microsoft Word DOC format!");
