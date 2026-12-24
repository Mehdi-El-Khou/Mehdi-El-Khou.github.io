window.PROJECT_DETAILS = {
    clients: {
        stats: [
            { value: "CRUD", label: "Customers & cities" },
            { value: "2", label: "Linked tables" },
            { value: "5", label: "Customers per page" },
            { value: "Laravel 11", label: "Framework" }
        ],
        context: [
            "Customer management is one of my first Laravel projects. The goal was to move from a “classic” PHP application, where each page mixes HTML and SQL queries, to a real MVC architecture with a professional framework.",
            "The application manages a list of customers, each linked to a city. Users can browse the paginated list, add a customer through a registration form and open a customer record to edit it. Cities are stored in their own table and offered in a drop-down list, which avoids typing errors.",
            "I used this project to learn the fundamentals of Laravel: routes, controllers, Eloquent models, migrations, seeders, factories and Blade views."
        ],
        objectives: [
            "Understand the MVC pattern with Laravel",
            "Model a one-to-many relationship (a city has many customers)",
            "Generate realistic test data with Faker",
            "Build a clean interface with Bootstrap"
        ],
        features: [
            "Paginated customer list (5 per page)",
            "Add form with city selection",
            "Pre-filled customer record for editing",
            "Confirmation message after each addition",
            "Automatically generated test data"
        ],
        architecture: [
            { label: "Back end", text: "Laravel 11 and PHP 8.2: web routes, ClientController and CityController, Client and City Eloquent models." },
            { label: "Database", text: "Migrations for the cities and clients tables (first name, last name, unique email, password, city). City hasMany Client / Client belongsTo City." },
            { label: "Test data", text: "ClientFactory with Faker and ClientSeeder, which creates 10 customers with a single command." },
            { label: "Interface", text: "Blade views and Bootstrap 5: customer table, pagination links, forms and flash messages." }
        ],
        sections: [
            { title: "Customer list", text: "The main screen shows customers in a table (ID, first name, last name, email). Laravel pagination splits the list into pages of 5, so the page stays fast and readable as the database grows.", images: ["01-liste-clients", "02-liste-clients-pagination"] },
            { title: "Customer record", text: "Clicking a customer opens their record with a pre-filled form. This is the basis of the edit feature.", images: ["03-fiche-client"] },
            { title: "Adding a customer", text: "The registration form asks for first name, last name, email, password and city. The city is picked from a list fed by the cities table. After saving, the user is redirected to the list with a success message.", images: ["04-ajouter-client"] }
        ],
        challenges: [
            { title: "Table relationships", text: "Linking each customer to a city with a foreign key, then showing the cities in the form through Eloquent relationships." },
            { title: "From plain PHP to Laravel", text: "Replacing separate PHP pages with routes and controllers, and learning how a Laravel project is organized." }
        ],
        learnings: [
            "Laravel fundamentals: routes, controllers, Eloquent, Blade",
            "Migrations and seeders to version the database",
            "Pagination and flash messages",
            "This project prepared me for the larger platforms I built later (ANP and SRM-MS internships)"
        ]
    },

    cahier: {
        stats: [
            { value: "2", label: "Roles (Admin, Teacher)" },
            { value: "13", label: "Routes" },
            { value: "5", label: "Demo classes" },
            { value: "Laravel 11", label: "Framework" }
        ],
        context: [
            "In many schools, the class logbook (cahier de texte) is still a paper register in which each teacher records what was covered in class. It is hard to consult or check, and it can get lost.",
            "Cahier de Texte is a web platform that digitizes this register. The administration manages teacher accounts and timetables. Each teacher has a personal space to see their timetable and classes, and to write the report and logbook entry for each class.",
            "After login, the application automatically redirects each user to the space that matches their role."
        ],
        objectives: [
            "Replace the paper logbook with an online solution",
            "Give the administration a view of teachers and timetables",
            "Give each teacher a simple space to record their classes",
            "Protect access with role-based authentication"
        ],
        features: [
            "Login with redirection by role (admin or teacher)",
            "Registration of new teachers",
            "Admin: add, edit and delete teachers",
            "Admin: view and edit timetables",
            "Teacher: timetable, classes and reports in tabs",
            "Teacher: write and edit the class logbook"
        ],
        architecture: [
            { label: "Back end", text: "Laravel 11: AuthController, AdminController and ProfController. Routes protected by the auth middleware." },
            { label: "Database", text: "classes, schedules (day, time, session) and reports (report and logbook) tables, plus the prof_classe pivot table for the many-to-many relationship between teachers and classes." },
            { label: "Security", text: "Laravel authentication (Auth::attempt), bcrypt password hashing, CSRF protection and server-side form validation." },
            { label: "Interface", text: "Blade views with custom CSS. The teacher dashboard is organized in JavaScript-driven tabs." }
        ],
        sections: [
            { title: "Login and registration", text: "Users log in with their email and password and land on the administrator dashboard or the teacher space, depending on their role. A new teacher can also create an account from the registration page.", images: ["01-connexion", "02-inscription"] },
            { title: "Administrator space", text: "The administrator sees the list of teachers, adds new ones (name, unique email, password) and edits their details directly in the table. They can also view each teacher's timetable and change the day, time or subject of a session.", images: ["03-admin-professeurs", "04-admin-ajout-professeur", "05-admin-emplois-du-temps", "06-admin-emplois-du-temps-suite"] },
            { title: "Teacher space", text: "Teachers have three tabs: their weekly timetable, their list of classes, and the reports with the logbook for each class. The edit button opens a form where they write the session content and the logbook entry.", images: ["07-prof-tableau-de-bord", "08-prof-classes", "09-prof-rapports-cahier", "10-prof-modifier-cahier"] }
        ],
        challenges: [
            { title: "Teacher / class relationship", text: "A teacher teaches several classes and a class has several teachers, which required a pivot table and Eloquent belongsToMany relationships." },
            { title: "Separate spaces by role", text: "Redirecting each user to the right dashboard after login and preventing teachers from reaching the administration pages." }
        ],
        learnings: [
            "Modeling many-to-many relationships with Laravel",
            "Setting up authentication with several roles",
            "Building seeders for a ready-to-use demo (classes and timetables)"
        ]
    },

    sportof: {
        stats: [
            { value: "20", label: "HTML pages" },
            { value: "4", label: "Leagues" },
            { value: "12", label: "Clubs" },
            { value: "0", label: "Frameworks" }
        ],
        context: [
            "Sportof is an online store selling jerseys from major European football clubs, with prices in dirhams. It is my first complete web project, built with HTML, CSS and JavaScript only, without any framework.",
            "The aim was to design a modern, pleasant storefront: the visitor picks a league, then a club, then sees the jersey page with size selection and an order form.",
            "The site has 20 pages: home, league menu, 4 league pages, 12 product pages, plus login and account creation pages."
        ],
        objectives: [
            "Master HTML5 and CSS3 on a real multi-page project",
            "Design clear navigation by category",
            "Create a consistent visual identity",
            "Add interactivity with JavaScript (sign-up and login)"
        ],
        features: [
            "Home page with banner, introduction and contact",
            "Browsing by league: LaLiga, Premier League, Bundesliga, Serie A",
            "12 product pages (Real Madrid, Barça, Man City, Liverpool, Bayern, Inter…)",
            "Size selection (S to XXL) and order form",
            "Sign-up and login in JavaScript with localStorage",
            "“Show password” option"
        ],
        architecture: [
            { label: "Structure", text: "Semantic HTML5: one page per league and per club, with a fixed header shared across the site." },
            { label: "Styling", text: "Custom CSS3 with Flexbox, the Google “Overpass” font, orange as the main color (#fb911f) and button hover effects." },
            { label: "Interactivity", text: "Vanilla JavaScript: password check at sign-up, account saved in the browser's localStorage and verified at login." }
        ],
        sections: [
            { title: "Home and navigation", text: "The home page introduces the store with a large banner, an “About” section and a contact form. The menu leads to the four major European leagues.", images: ["01-accueil", "02-menu-ligues"] },
            { title: "Leagues and clubs", text: "Each league shows three clubs. Clicking a club opens the jersey page: photo, price in dirhams, size selection from S to XXL, and a form with phone number and delivery address.", images: ["03-laliga", "04-real-madrid", "05-premier-league", "06-manchester-city", "07-bundesliga", "08-serie-a"] },
            { title: "Customer account", text: "Visitors can create an account (username, email, password, phone, date of birth). JavaScript checks that both passwords match, saves the account, then redirects to the login page.", images: ["09-connexion", "10-creer-compte"] }
        ],
        challenges: [
            { title: "Consistency across 20 pages", text: "Keeping the same header, colors and layout on every page without a framework, thanks to a shared stylesheet." },
            { title: "Logic without a server", text: "Simulating sign-up and login entirely in the browser with localStorage." }
        ],
        learnings: [
            "Solid foundations in HTML, CSS and JavaScript",
            "Organizing a multi-page website",
            "The limits of a site without a back end, which led me to learn PHP and Laravel next"
        ]
    },

    foot: {
        stats: [
            { value: "48", label: "Teams tracked" },
            { value: "104", label: "Matches predicted" },
            { value: "1,615", label: "Players analyzed" },
            { value: "58%", label: "Accuracy (test)" }
        ],
        context: [
            "Web Mining Foot (code name “ArenA Intelligence”) is a data science project about the 2026 World Cup. It automatically collects data on the 48 qualified national teams, builds form indicators and trains a model that predicts the outcome of each match: win, draw or loss.",
            "The data comes from the SofaScore API (schedule, last 15 matches of each team, squads and player statistics) and the official FIFA ranking. SofaScore blocks simple requests (403 error), so I used Playwright to open a real browser, get the cookies and then call the API.",
            "The whole pipeline runs with one command and can restart automatically every 3 hours. Results are shown in a Streamlit dashboard with 4 tabs."
        ],
        objectives: [
            "Automatically collect up-to-date sports data (web mining)",
            "Build relevant features without data leakage",
            "Predict the win/draw/loss results of the 104 World Cup matches",
            "Make the predictions understandable in an interactive dashboard"
        ],
        features: [
            "SofaScore scraping with Playwright (working around the 403 block)",
            "Live retrieval of the FIFA ranking",
            "48 features per match: form, FIFA ranking, squad quality",
            "Calibrated Random Forest with repeated cross-validation",
            "“Upset” detection (model favorite ranked lower by FIFA)",
            "Streamlit dashboard: predictions, teams, insights, comparison"
        ],
        architecture: [
            { label: "Collection", text: "Python and Playwright (headless Chromium) for the SofaScore API, FIFA public API for the ranking. 580 historical matches, 1,615 players and 211 ranked teams." },
            { label: "Preparation", text: "Pandas: for each match, only strictly earlier matches are used (no data leakage). Form over 15 matches, FIFA rank and points gaps, average age, market value and average squad rating." },
            { label: "Model", text: "scikit-learn: RandomForestClassifier (200 trees, depth 12, balanced classes), chronological split, probability calibration and 5 × 5 cross-validation." },
            { label: "Visualization", text: "Streamlit with a custom dark theme: match cards with flags, probability bars, filters, sorting by confidence and CSV export." },
            { label: "Automation", text: "A script chaining collection, feature building, training, prediction and audit report, with an automatic update every 3 hours." }
        ],
        sections: [
            { title: "Dashboard home", text: "A home page introduces the project before entering the main interface, organized in four tabs.", images: ["01-accueil"] },
            { title: "World Cup predictions", text: "Each upcoming match is shown as a card: flags, date, stadium local time, host city and win, draw or loss probabilities. You can filter by team, sort by date, confidence or uncertainty, and export the predictions to CSV. A table flags the “upset” matches.", images: ["03-predictions-cdm-2026", "04-predictions-matchs", "05-predictions-matchs-suite"] },
            { title: "National teams", text: "Each team page gathers its FIFA rank and points, its last 15 matches and squad indicators (average age, market value in millions of euros). A players tab filters by position and number of caps.", images: ["07-equipes-nationales", "08-equipes-15-derniers-matchs", "09-equipes-suite"] },
            { title: "Insights and comparison", text: "The insights center shows the model's average confidence, the distribution of forecasts, and the safest and most uncertain matches. The comparison tool pits two teams against each other on all indicators and gives a verdict, with the model's prediction if they meet.", images: ["10-centre-insights", "11-centre-insights-suite", "12-comparateur-equipes", "13-comparateur-equipes-suite"] }
        ],
        challenges: [
            { title: "Scraping block", text: "SofaScore returns a 403 error to ordinary requests. Solution: drive a real browser with Playwright to obtain the session cookies." },
            { title: "Avoiding data leakage", text: "For each match, features are computed only from earlier matches, otherwise the model would “cheat” by seeing the future." },
            { title: "Little labeled data", text: "Only 157 usable matches: I used repeated cross-validation (25 training runs) to get a reliable measure." }
        ],
        learnings: [
            "58% accuracy on test matches and 54% in cross-validation, against 42% when always predicting the most frequent result",
            "The model predicts wins well but draws very poorly, which remain the hardest result to anticipate",
            "Designing an end-to-end data pipeline, from collection to dashboard"
        ]
    },

    "anp-dashboard": {
        stats: [
            { value: "3", label: "Ports covered" },
            { value: "10", label: "Equipment types" },
            { value: "Excel", label: "Import and export" },
            { value: "Laravel 12", label: "Framework" }
        ],
        context: [
            "I built this tool during my internship at the National Ports Agency (ANP), in Safi. The IT equipment of the ports (computers, printers, phones, UPS units, projectors) was tracked in Excel files, one per site, which made it hard to get an overall view of the fleet or to know what had to be renewed.",
            "TB-Board centralizes this inventory in a single web application: a dashboard summarizes the fleet, an inventory can be searched and filtered, and each piece of equipment has its own record. Excel files can still be imported and the filtered inventory can be exported back to Excel.",
            "The screenshots below use demonstration data, not the Agency's real inventory."
        ],
        objectives: [
            "Replace scattered Excel files with a single inventory",
            "Give managers an overall view of the fleet and of what needs renewing",
            "Find incomplete records quickly (missing inventory or serial number)",
            "Keep a trace of every import and export"
        ],
        features: [
            "Dashboard: key figures and charts by port, equipment condition, type and brand",
            "Inventory with search and filters by port, location, entity, type, condition and incomplete data",
            "Create, view, edit and delete an equipment record",
            "Import of .xlsx and .csv files, either added to the fleet or replacing it",
            "Excel export of the filtered inventory",
            "History of imports and exports, with a download of each file"
        ],
        architecture: [
            { label: "Back end", text: "Laravel 12 and PHP 8.2: controllers for the dashboard, the equipment, the import, the export and the history, plus three services (import, export and Excel synchronization)." },
            { label: "Database", text: "SQLite with an equipment table (user, port, location, entity, type, brand, model, serial number, inventory code, functional and material condition) and a history table." },
            { label: "Excel", text: "PhpSpreadsheet reads the files of each site and writes the exports. A command-line task is also provided to synchronize the Excel files." },
            { label: "Interface", text: "Blade, Tailwind CSS 4 and Vite, with Chart.js for the charts and Alpine.js for the interactions." }
        ],
        sections: [
            { title: "Dashboard", text: "The home page shows how many pieces of equipment are referenced, how many are in good condition, how many need replacing and how many have no inventory number. Charts break the fleet down by port, by condition, by type and by brand.", images: ["01-tableau-de-bord"] },
            { title: "Inventory", text: "The inventory lists every piece of equipment with its user, port, location, entity, type, brand, model, serial number and condition. Filters narrow the list down, and the Save button exports the current selection to Excel.", images: ["02-inventaire"] },
            { title: "Equipment record", text: "Each record gathers the technical details and a status panel that flags what is still missing (inventory number, serial number) and whether renewal is recommended.", images: ["03-fiche-equipement"] },
            { title: "Data entry", text: "New equipment can be entered by hand, with lists for the port, entity, type and condition to avoid typing errors, or imported from an Excel or CSV file.", images: ["04-saisie-manuelle"] }
        ]
    },

    orvexa: {
        stats: [
            { value: "1", label: "Live tool (rewriting)" },
            { value: "3", label: "Languages (EN, FR, AR)" },
            { value: "2", label: "Services (FastAPI, Laravel)" },
            { value: "100/100", label: "Quality score on my tests" }
        ],
        context: [
            "Orvexa is a platform of AI writing tools split into two services: a FastAPI service that talks to the language model, and a Laravel API that manages accounts, credits, history and administration.",
            "At this stage only one tool is live: rewriting and proofreading text in English, French and Arabic. The other tools (translation, PDF questions, CV, ideas, images, data) are declared in the registry with their credit cost, but are not implemented yet.",
            "The project has no web interface yet: it is used through its API. The screenshots show the real platform running locally, with demonstration accounts: each screen displays the actual responses of the API."
        ],
        objectives: [
            "Offer a rewriting tool with a choice of tone, length and language",
            "Keep the quality of the output high, with a target score between 90 and 100",
            "Charge credits per tool and keep each user's history",
            "Separate the AI engine from the account and billing logic"
        ],
        features: [
            "Rewrite or improve a text of up to 12,000 characters, with four tones (neutral, professional, friendly, concise) and three lengths (same, shorter, longer)",
            "French, English and Arabic, with a quality score from 0 to 100 on every answer",
            "Registration, login, profile and token authentication (Sanctum)",
            "Free plan with credits that renew, checked before each call",
            "History of every run, which can be archived, restored or deleted",
            "Administrator area: statistics, user management and usage log, forbidden to normal users"
        ],
        architecture: [
            { label: "AI service", text: "FastAPI (Python). The text is sent to a language model through Groq or OpenAI, after French lexicon corrections and a check with the public LanguageTool API. Without an API key the service answers 503 instead of returning a weak result." },
            { label: "API", text: "Laravel 12 with Sanctum tokens. The tool route proxies the request to the AI service, returns 402 when credits run out, and records each call in a history and a usage log." },
            { label: "Database", text: "SQLite with users (role, plan and credits), personal access tokens, tool history and usage log." },
            { label: "Status", text: "Rewriting works end to end. The six other tools are planned and not implemented, and there is no front end yet." }
        ],
        sections: [
            { title: "Architecture", text: "The client talks to the Laravel API with a Sanctum token. Laravel checks the user's credits, forwards the text to the FastAPI service and records the call in the history and the usage log.", images: ["01-architecture"] },
            { title: "Rewriting", text: "Three real runs: a French application sentence, an English announcement with grammar mistakes and an Arabic sentence. Each answer comes back with its quality score and the credits left.", images: ["02-reecriture"] },
            { title: "Account and credits", text: "A new account starts on the free plan with 125 credits. Each rewrite costs one credit. A wrong password is rejected with a validation error.", images: ["03-compte-credits"] },
            { title: "History", text: "Every run is saved for its user with the input, the output, the language and the quality, and can be archived or deleted.", images: ["04-historique"] },
            { title: "Administration", text: "Administrators see the number of users, rewrites and credits used, the list of users and the usage log. A normal user receives a 403 error on these routes.", images: ["05-administration"] },
            { title: "Tools registry", text: "Each tool has its own endpoint, responsibility and credit cost. Rewriting is the only one implemented; the six others are declared and still to be built.", images: ["06-registre-outils"] }
        ]
    },

    univer: {
        stats: [
            { value: "3", label: "Pages (login, teacher, student)" },
            { value: "React 19", label: "Front end" },
            { value: "Express", label: "Login API" },
            { value: "MySQL", label: "Users table" }
        ],
        context: [
            "Univer is an online learning platform for students and teachers that I started as an academic project. The goal is online quizzes (MCQs).",
            "Only the first building block exists: the login. The front end sends the credentials to an Express API, which looks the user up in MySQL and returns the role. Teachers and students are then sent to their own page.",
            "The teacher and student pages are empty placeholders for now. Quiz creation, answering and grading are still to be built, which is why the project is marked as in progress."
        ],
        objectives: [
            "Let students and teachers sign in to separate spaces",
            "Later: teachers create MCQs, students answer them and get a grade"
        ],
        features: [
            "Login form (username and password) in React",
            "POST /login on the Express API, checked against the users table",
            "Redirection by role: teacher or student",
            "Wrong credentials rejected with a 401 error message"
        ],
        architecture: [
            { label: "Front end", text: "React 19 with React Router: a login component and two role pages. Requests go through axios." },
            { label: "Back end", text: "Node.js and Express on port 5000, with a single route, POST /login." },
            { label: "Database", text: "MySQL database univerdb with a users table (username, password, role). Passwords are not hashed yet, which is the first thing to fix." }
        ],
        sections: [
            { title: "Login", text: "The entry point of the platform: a form with username and password, filled here with a demonstration teacher account.", images: ["01-connexion"] },
            { title: "Role-based redirection", text: "The API returns the role stored in the database and the React router opens the matching page: the teacher page or the student page. Both are placeholders for now.", images: ["02-redirection-roles"] },
            { title: "Database and API", text: "The users table of the univerdb MySQL database and the answers of POST /login: the role on success, a 401 error on a wrong password. The accounts shown were created for these screenshots.", images: ["03-base-et-api"] }
        ]
    },

    anp: {
        stats: [
            { value: "3", label: "Roles" },
            { value: "~70", label: "Routes" },
            { value: "40", label: "Views" },
            { value: "AI", label: "Built-in XGBoost" }
        ],
        context: [
            "I built this project during my internship at the National Ports Agency (ANP). Staff in the various divisions reported problems (equipment, safety, infrastructure, IT, operations) in scattered ways, which made follow-up and traceability difficult.",
            "I developed an internal web platform that centralizes all complaints. Each employee files a complaint and follows its status in real time. The administrator processes it and, once it is completed, signs it electronically: an official PDF with the ANP logo is then generated and archived.",
            "To help employees word their requests well, I added an AI assistant. From a few keywords, it drafts a complaint in four parts (context, problem, impact, request) and automatically predicts its category and priority with an XGBoost model."
        ],
        objectives: [
            "Centralize complaints from all divisions",
            "Provide transparent tracking with clear statuses",
            "Keep a record of every action (audit) and archive cases as signed PDFs",
            "Help employees write complete complaints with AI"
        ],
        features: [
            "Three roles: Administrator, Director and Staff (5 grades)",
            "Registration approved by the administrator, who assigns division and grade",
            "Life cycle: Pending, In progress, Rejected, Completed",
            "Mouse-drawn signature and automatically generated archive PDF",
            "AI assistant: structured drafting and category / priority prediction",
            "Internal notifications, full history and Excel / PDF exports",
            "Real-time tracking (automatic refresh every 5 seconds)"
        ],
        architecture: [
            { label: "Back end", text: "Laravel 12 and PHP 8.2: 20 controllers organized by space (Admin, Director, User, Auth, AI), 3 services and 3 custom middlewares (role, active account, mandatory password change)." },
            { label: "Database", text: "MySQL: divisions, users, complaints, notifications and activity log. Complaints also store the AI data and archive details (PDF, signer, date, signature)." },
            { label: "Artificial intelligence", text: "Python: scikit-learn TF-IDF + XGBoost pipelines for priority (4 classes) and category (5 classes), plus a multi-label model that checks whether the complaint states the place, date, impact and request. Laravel calls the Python script and exchanges data as JSON." },
            { label: "PDF and signature", text: "Dompdf generates the A4 archive PDF with the ANP logo. The signature is drawn on an HTML5 canvas and embedded in the document." },
            { label: "Interface", text: "Blade, Tailwind CSS 4 and Vite. Dashboards tailored to each role, notification bell and search filters." }
        ],
        sections: [
            { title: "Platform access", text: "An employee creates an account, which stays pending until the administrator approves it. When the administrator creates an account, the user must change the password at first login.", images: ["01-connexion", "02-inscription"] },
            { title: "Administrator space", text: "The administrator oversees all activity: approving or rejecting registrations, managing users, and viewing and filtering all complaints. On a complaint page they change the status with a note, and to close it they draw their signature: the signed PDF is generated and filed in the archives. Every action is recorded in the history, which can be exported to Excel or PDF.", images: ["03-admin-tableau-de-bord", "04-admin-utilisateurs", "05-admin-demandes-inscription", "06-admin-reclamations", "07-admin-detail-reclamation", "08-admin-detail-reclamation-suite", "09-admin-archives", "10-admin-historique"] },
            { title: "Director space", text: "The director has an overview of activity, with read access to all complaints, report exports, and access to the archives and history.", images: ["11-directeur-tableau-de-bord", "12-directeur-reclamations"] },
            { title: "Staff space", text: "Employees see their complaints and their status, updated automatically without reloading the page. They are notified of every change, download the PDF when a case is closed and manage their profile. A division head also sees all complaints from their division.", images: ["13-utilisateur-tableau-de-bord", "14-utilisateur-mes-reclamations", "17-utilisateur-suivi-reclamation", "18-profil"] },
            { title: "AI writing assistant", text: "The employee types a few keywords, for example “water leak office 3 since Monday”. The assistant extracts the place, subject and date, drafts a structured complaint, predicts category and priority with XGBoost, then points out missing information. The employee reviews, adjusts and sends.", images: ["15-nouvelle-reclamation-assistant-ia", "19-assistant-ia-reclamation-generee", "20-assistant-ia-reclamation-generee-suite"] }
        ],
        challenges: [
            { title: "Connecting Laravel and Python", text: "The model is in Python and the application in PHP. Laravel runs the Python script and exchanges JSON, with a fallback (FastAPI API, then a rules engine) if Python is unavailable." },
            { title: "Full traceability", text: "Every creation, status change or deletion is logged, and a completed complaint is locked to guarantee the integrity of the archives." },
            { title: "Access security", text: "Custom middlewares, account approval by the administrator, ownership checks on every complaint and mandatory password change." }
        ],
        learnings: [
            "Building a complete application for a real client, inside a company",
            "Integrating a machine learning model into a web application",
            "Designing the project in UML (use case, class, state, sequence diagrams) before coding",
            "Writing an internship report and presenting the project to my supervisor"
        ]
    },

    sphp: {
        stats: [
            { value: "4", label: "User spaces" },
            { value: "26", label: "Pages" },
            { value: "10", label: "Tables" },
            { value: "Auto", label: "Intervention scheduling" }
        ],
        context: [
            "SPHP is a management platform for a hygiene company offering pest control, rodent control, disinfection, cleaning and food hygiene services. It manages clients that may have several sites, and contracts that set a number of interventions per month.",
            "The core of the project is automation. When a contract is created, the platform computes the intervention schedule for its whole duration, spreading visits evenly within each month. It then assigns technicians automatically according to their availability and workload.",
            "The project is written in plain PHP without a framework, so I had to build authentication, roles, security and code organization myself."
        ],
        objectives: [
            "Centralize clients, sites, contracts and interventions",
            "Generate the schedule from the contract's duration and frequency",
            "Assign technicians without time conflicts",
            "Give clients an online space (subscriptions, requests, contracts)"
        ],
        features: [
            "Four spaces: Admin, Manager, Technician and Client",
            "Automatically computed intervention schedule",
            "Automatic technician assignment (8 am, 12 pm and 4 pm slots)",
            "Online subscription with electronic signature by client and admin",
            "Automatically generated PDF contract (Dompdf)",
            "Intervention report with photos",
            "Automatic alerts: expiring contracts, next-day interventions, delays",
            "Statistics with Chart.js"
        ],
        architecture: [
            { label: "Back end", text: "Plain PHP 8 organized by role (one folder of pages per space), centralized business functions and access control on every page." },
            { label: "Database", text: "MySQL: users, clients, sites, services, contracts, requests, interventions, photos, alerts and subscription requests. Access through PDO with prepared statements." },
            { label: "Scheduling algorithm", text: "For each contract month and a frequency N, interventions are placed on days “number of days in the month / (N + 1) × i”. Example: 2 interventions a month fall around the 10th and the 20th." },
            { label: "Automatic assignment", text: "For each intervention, the algorithm tests every technician on every free slot (no other intervention within 4 hours) and picks the one with the lowest workload. The manager then confirms to lock it." },
            { label: "Tools", text: "Dompdf for PDF contracts, Chart.js for charts, signatures drawn on an HTML5 canvas." }
        ],
        sections: [
            { title: "Public site and access", text: "A home page presents the company and its services. A client can sign up: the platform creates both the account and the client record, then gives access to the client space.", images: ["01-accueil", "02-accueil-suite", "03-connexion", "04-inscription-client"] },
            { title: "Administration", text: "The administrator runs the business from a dashboard with charts (planned and completed interventions over 12 months, most requested services, technician performance). They confirm subscriptions by checking payment and signing: the contract, its schedule and the assignments are then created automatically. They also follow interventions, alerts and staff.", images: ["05-admin-dashboard", "07-admin-abonnements", "08-admin-contrats", "09-admin-detail-contrat", "10-admin-suivi-interventions", "12-admin-alertes", "13-admin-personnel"] },
            { title: "Manager space", text: "The manager organizes the work: viewing the schedule in a monthly calendar, checking and confirming the suggested assignments, scheduling one-off requests and managing clients.", images: ["14-manager-dashboard", "15-manager-calendrier", "16-manager-interventions", "17-manager-clients"] },
            { title: "Technician space", text: "Technicians view their interventions and calendar. After each visit they fill in the report: arrival and departure times, products used, work done, observations and photos. The intervention is then marked as completed.", images: ["18-technicien-dashboard", "19-technicien-interventions", "20-technicien-calendrier"] },
            { title: "Client space", text: "Clients view their contracts and download the PDF. They can request a new subscription by choosing the service, duration and frequency, then signing with the mouse. They can also request a one-off intervention, accept or decline the proposed date, and rate completed interventions.", images: ["21-client-espace", "22-client-contrats", "23-client-demande-abonnement", "24-client-demande-intervention"] }
        ],
        challenges: [
            { title: "Automatic scheduling", text: "Spreading interventions evenly over months of 28 to 31 days, respecting the contract's start and end dates, and allowing the schedule to be regenerated." },
            { title: "Avoiding time conflicts", text: "A technician cannot have two interventions too close together: the algorithm checks availability, balances the workload and fixes conflicts." },
            { title: "Security without a framework", text: "PDO prepared statements against SQL injection, hashed passwords, escaping against XSS and a role check on every page." }
        ],
        learnings: [
            "Designing business algorithms (scheduling and assignment)",
            "Structuring a large PHP application without a framework",
            "Using SQL transactions to guarantee consistency (contract, schedule and assignments created together)"
        ]
    },

    location: {
        stats: [
            { value: "3", label: "Roles" },
            { value: "10", label: "Controllers" },
            { value: "26", label: "Razor views" },
            { value: ".NET 9", label: "Framework" }
        ],
        context: [
            "Car rental is a platform connecting customers who want to rent a car with owners who offer their vehicles, under the supervision of an administrator.",
            "The whole process is automated: the customer books online with their ID and a photo of their driving licence, the owner accepts or declines, then an official rental contract is generated as a PDF. Rental statuses change automatically according to the dates.",
            "The project is built with ASP.NET Core MVC, Entity Framework Core and MySQL. It is my most complete project in the Microsoft .NET ecosystem."
        ],
        objectives: [
            "Digitize the whole rental journey, from booking to contract",
            "Manage three types of users with different permissions",
            "Automatically generate professional PDF contracts",
            "Allow incidents to be reported and handled"
        ],
        features: [
            "Car catalog with filters (brand, price, year)",
            "Booking with dates, ID and driving licence photo",
            "Price computed server side (daily rate × number of days)",
            "Acceptance or refusal by the owner",
            "10-clause PDF contract generated with QuestPDF",
            "Automatic statuses: Pending, Accepted, Ongoing, Completed, Cancelled",
            "Incident reports and notifications to the administrator"
        ],
        architecture: [
            { label: "Back end", text: "ASP.NET Core MVC (.NET 9): 10 controllers, a status update service and a contract generation service." },
            { label: "Database", text: "Entity Framework Core with MySQL (Pomelo), 7 migrations. Tables: users, cars, rentals, contracts, reports, notifications and payments." },
            { label: "PDF contracts", text: "QuestPDF generates a complete A4 contract: parties, identity check, vehicle, period, total price and terms. Each contract has a unique number." },
            { label: "Security", text: "BCrypt password hashing, 30-minute secure session, anti-forgery (CSRF) protection on all forms and ownership checks on every car, rental and contract." },
            { label: "Interface", text: "Razor views, Bootstrap 5 and jQuery Validation for client-side checks." }
        ],
        sections: [
            { title: "Login and registration", text: "Users sign up as a customer or an owner, then land in the space that matches their role.", images: ["01-connexion", "02-inscription"] },
            { title: "Customer journey", text: "The customer browses the catalog and filters by brand, price or year, with available cars first. To book, they choose the dates, enter their ID number and upload a photo of their driving licence. They then follow their rentals, download their contracts and can report a problem with a vehicle.", images: ["03-client-voitures-disponibles", "04-client-catalogue-voitures", "05-client-reservation", "06-client-historique", "07-client-mes-contrats", "08-client-signalement"] },
            { title: "Owner space", text: "Owners add and manage their cars (brand, model, year, daily rate, photo). They receive booking requests and accept or decline them. Once a rental is accepted, the PDF contract is generated automatically with the details of both parties.", images: ["09-locataire-tableau-de-bord", "10-locataire-tableau-de-bord-suite", "11-locataire-detail-location", "12-contrat-de-location", "13-locataire-ajouter-voiture"] },
            { title: "Administration", text: "The administrator oversees the whole platform: rentals, customers, owners, car availability and contracts. They are notified of each incident report, handle it and can create other administrator accounts.", images: ["14-admin-tableau-de-bord", "15-admin-tableau-de-bord-suite", "17-admin-notifications", "18-profil"] }
        ],
        challenges: [
            { title: "Automatic statuses", text: "A request left unanswered for 3 days is cancelled, a rental starts on the planned date, and on the return date it ends and the car becomes available again." },
            { title: "Reliable pricing", text: "The price shown in JavaScript is only an estimate: the final amount is always recomputed server side to prevent tampering." },
            { title: "Secure upload", text: "The licence photo is checked (jpg, png or pdf, 5 MB maximum) and renamed with a unique identifier." }
        ],
        learnings: [
            "Mastering ASP.NET Core MVC and Entity Framework Core",
            "Generating professional PDF documents",
            "Modeling a complete business process with its statuses"
        ]
    },

    srm: {
        stats: [
            { value: "4", label: "Roles" },
            { value: "20", label: "Request types" },
            { value: "48", label: "Views" },
            { value: "48 h", label: "Processing target" }
        ],
        context: [
            "I built this project during my internship at SRM-MS (Société Régionale Multiservices), which distributes water and electricity in the Safi region. Customers file many technical requests: subscription, meter change, leak, outage, inspection… Following them up was difficult and not very transparent.",
            "I developed a platform that tracks each request from the moment the customer files it until a technician completes it. It covers 20 request types and measures processing time, with a 48-hour target.",
            "Once a request is completed, the customer rates the technician. These ratings feed a ranking and statistics that help management steer the service."
        ],
        objectives: [
            "Centralize all customer technical requests",
            "Track each request with precise statuses and dates",
            "Measure performance (turnaround times, technician ratings)",
            "Ease communication between customers, agents and technicians"
        ],
        features: [
            "Four roles: Administrator, Agent, Technician and Customer",
            "Life cycle: Pending, In progress, Completed, Cancelled",
            "Technician assignment and intervention calendar",
            "Customer rating of the technician (score, quality, punctuality, courtesy)",
            "Internal messaging with role-based rules",
            "Statistics, charts and archived PDF / CSV reports",
            "News bulletins and notifications"
        ],
        architecture: [
            { label: "Back end", text: "Laravel 10: 21 controllers, 10 models, 4 policies and about thirty authorization rules (Gates) controlling exactly who can do what." },
            { label: "Database", text: "MySQL, 10 business tables: users, request types, requests, comments, ratings, notifications, conversations, messages, bulletins and archives." },
            { label: "Reports", text: "Dompdf for 4 PDF report templates (requests, ratings, technicians, statistics) and CSV exports, all archived." },
            { label: "Interface", text: "Tailwind CSS, Alpine.js, Chart.js for charts and FullCalendar for the intervention calendar." },
            { label: "Security", text: "Session authentication, hashed passwords, CSRF protection, Laravel policies, SQL transactions and API rate limiting." }
        ],
        sections: [
            { title: "Home and login", text: "A home page presents the service. Each user logs in and lands on a dashboard tailored to their role.", images: ["01-accueil", "02-connexion"] },
            { title: "Managing requests", text: "The administrator and agents see all requests with their status. When a technician is assigned, the request moves to in progress and the technician is notified. Statistics show average turnaround, the share handled within 48 hours and the breakdown by request type.", images: ["03-admin-dashboard", "04-admin-dashboard-suite", "05-admin-demandes", "06-admin-detail-demande", "07-admin-statistiques", "08-admin-statistiques-graphiques"] },
            { title: "Administration and follow-up", text: "The administrator manages users, views the technician ranking based on customer ratings, generates PDF reports, plans interventions in a calendar, browses the archives and publishes news bulletins.", images: ["09-admin-utilisateurs", "10-admin-evaluations-techniciens", "11-admin-rapports", "12-admin-calendrier-interventions", "13-admin-archives", "14-bulletins-information"] },
            { title: "Technicians and customers", text: "Technicians only see the requests assigned to them. They mark them as completed with an intervention report and can ask a colleague for help. Customers file requests (type, address, urgency, description), follow their progress, exchange messages and rate the technician.", images: ["15-technicien-dashboard", "16-technicien-interventions", "17-client-dashboard", "18-client-mes-demandes", "19-client-nouvelle-demande", "20-messagerie"] }
        ],
        challenges: [
            { title: "Fine-grained permissions", text: "Four roles with very different rights: I used Laravel policies and Gates to centralize the access rules." },
            { title: "Measuring performance", text: "Automatically computing processing and completion times, and each technician's average rating." },
            { title: "Controlled messaging", text: "A customer can only write to administrators and to the technicians on their requests; a technician only to their customers and administrators." }
        ],
        learnings: [
            "My first experience in a company on a real project",
            "Gathering user needs and turning them into features",
            "Mastering advanced authorization in Laravel (policies and Gates)"
        ]
    },

    ia: {
        stats: [
            { value: "1,500", label: "Training episodes" },
            { value: "1,835", label: "States learned" },
            { value: "−25%", label: "Queue length during training" },
            { value: "3", label: "Team members" }
        ],
        context: [
            "This distributed artificial intelligence project, built by a team of three, tackles a concrete urban problem: congestion at intersections. Conventional traffic lights switch at fixed intervals, even when one road is empty and the other is jammed.",
            "We modeled a four-way intersection as a Markov decision process (MDP), then coded from scratch a Q-learning agent that learns to control the lights. At each step, the agent observes the queues and decides to keep or change the light phase, aiming to reduce the total waiting.",
            "The agent is compared with a conventional fixed-cycle light on two traffic scenarios. A Tkinter graphical interface shows the simulation in real time."
        ],
        objectives: [
            "Formalize a real problem as an MDP (states, actions, rewards)",
            "Implement Q-learning without a reinforcement learning library",
            "Compare the agent with a conventional solution on several scenarios",
            "Visualize the agent's behavior in real time"
        ],
        features: [
            "North / South / East / West intersection simulation",
            "Random vehicle arrivals (Poisson distribution)",
            "Q-learning agent with ε-greedy exploration",
            "Balanced and asymmetric traffic scenarios",
            "Comparison with a fixed-cycle light",
            "Animated graphical interface with speed control"
        ],
        architecture: [
            { label: "State", text: "Length of the four queues (0 to 4 and more) and light phase (North-South green, East-West green or amber): 1,875 possible states." },
            { label: "Actions and reward", text: "Two actions: keep the phase or change it (going through amber). The reward is minus the total number of waiting vehicles, with a small penalty for each change." },
            { label: "Agent", text: "Tabular Q-learning: learning rate α = 0.1, discount factor γ = 0.95, exploration ε decaying from 1 to 0.05." },
            { label: "Tools", text: "Python, NumPy, Pandas, Matplotlib and Seaborn for the curves, Tkinter for the graphical demo, LaTeX for the report." }
        ],
        sections: [
            { title: "Intersection simulation", text: "The interface shows the intersection, lights and animated cars. You choose the policy (Q-learning or fixed cycle) and the scenario, then start, pause or step through. Live metrics show the phase, chosen action, reward and total waiting.", images: ["01-interface-initiale", "02-simulation-qlearning", "03-simulation-qlearning-trafic"] },
            { title: "Test scenarios", text: "Two scenarios are tested: balanced traffic, where all four directions receive as many cars, and asymmetric traffic, where the North-South axis is much busier. The fixed-cycle light changes phase every 10 steps.", images: ["04-scenario-asymetrique", "05-baseline-cycle-fixe"] },
            { title: "Agent training", text: "Over 1,500 episodes, the reward rises and the average queue falls by about 25% between the start and end of training: the agent does learn a strategy.", images: ["06-courbe-recompense-entrainement", "07-courbe-attente-entrainement"] },
            { title: "Comparison with the fixed light", text: "Over 100 evaluation episodes, the fixed-cycle light remains slightly better in both scenarios (about 70 waiting vehicles against 76). We analyzed this result: the simplified state (queues capped at 4) prevents the agent from telling a medium queue from a very long one.", images: ["08-comparaison-qlearning-vs-baseline-equilibre", "09-comparaison-qlearning-vs-baseline-asymetrique"] }
        ],
        challenges: [
            { title: "State space size", text: "A queue can hold up to 50 vehicles: values had to be grouped to keep the Q-table at a reasonable size." },
            { title: "Balancing exploration and exploitation", text: "Tuning the decay of ε so that the agent explores enough at first, then exploits what it has learned." }
        ],
        learnings: [
            "A learning agent is not necessarily better than a well-chosen simple rule: always compare against a baseline",
            "Identified improvements: a richer state, more episodes, or a Deep Q-Network",
            "This work prepares part 2 of the project: several coordinated intersections as a multi-agent system"
        ]
    },

    strategies: {
        stats: [
            { value: "1.2 M", label: "Reviews in the corpus" },
            { value: "20,000", label: "Reviews analyzed" },
            { value: "12", label: "Themes detected" },
            { value: "3", label: "Team members" }
        ],
        context: [
            "This web mining project, built by a team of three, answers a marketing question: what makes customers of an e-commerce site unhappy, and which actions should come first?",
            "We started from the multilingual Amazon Reviews corpus (1.2 million reviews) and kept a balanced sample of 20,000 reviews in French. Each review is cleaned, then labeled negative, neutral or positive according to its rating.",
            "We then grouped the reviews by theme with clustering, measured the link between themes and satisfaction, and built a Streamlit dashboard. A SHAP explainability module shows which words make a review negative."
        ],
        objectives: [
            "Identify customers' main pain points",
            "Link each theme to satisfaction (average rating, share of negative reviews)",
            "Prioritize concrete marketing actions",
            "Make the model's predictions explainable"
        ],
        features: [
            "Text cleaning: HTML, URLs, emojis, duplicates",
            "Detection of 12 themes with TF-IDF and K-Means clustering",
            "χ² statistical test between themes and ratings",
            "Theme × rating heat maps",
            "Top problems with urgency level and recommended action",
            "Word-by-word explanation of predictions with SHAP",
            "Fine-tuning trial of multilingual DistilBERT"
        ],
        architecture: [
            { label: "Data", text: "Multilingual Amazon Reviews (Kaggle): 1.2 million reviews. French filtering and balanced sampling by rating, giving about 20,000 training and 5,000 test reviews." },
            { label: "Themes", text: "TF-IDF (5,000 terms, single words and word pairs), then MiniBatchKMeans with 12 groups. The χ² test confirms a very strong link between theme and rating (χ² = 966.85)." },
            { label: "Explainability", text: "Logistic regression on TF-IDF to detect negative reviews, explained with SHAP (LinearExplainer): risk words and reassuring words for each review." },
            { label: "Deep learning", text: "Fine-tuning of distilbert-base-multilingual-cased with Hugging Face Transformers on 3 classes." },
            { label: "Dashboard", text: "Streamlit and Plotly: filters by category and product, key indicators, interactive charts." }
        ],
        sections: [
            { title: "Key indicators", text: "The dashboard sums up the analysis: number of reviews, average rating (2.99 out of 5), share of negative reviews (40%) and number of critical problems, with a color alert by severity. Filters target a category or a product.", images: ["01-dashboard-kpis"] },
            { title: "Analysis by theme", text: "The heat maps cross the 12 themes with the ratings, by volume or percentage. The most problematic themes stand out at once: 6 of the 12 have an average rating below 3. Real review examples illustrate each theme.", images: ["02-heatmap-theme-note", "03-heatmap-pourcentage", "04-exemples-avis-clients"] },
            { title: "Explainability with SHAP", text: "For a given review, SHAP gives the risk that it is negative and shows the words that weighed in the decision: in red those pushing towards negative, in green the reassuring ones. The model is no longer a black box.", images: ["05-explications-shap", "07-lecture-rapide-shap"] }
        ],
        challenges: [
            { title: "Training a Transformer without a GPU", text: "Fine-tuning DistilBERT on a laptop gave weak results (F1 of 0.19) for lack of computing power. We documented it as a lead to pursue on a GPU (Google Colab)." },
            { title: "Noisy text", text: "Reviews with HTML, emojis, typos and duplicates: thorough cleaning was essential before any analysis." }
        ],
        learnings: [
            "A simple but explainable model (TF-IDF + SHAP) is often more useful for decisions than a complex one",
            "The worst theme (products that do not work) has an average rating of 2.55 and 54% negative reviews",
            "Writing a scientific report and presenting the results on video"
        ]
    },

    prison: {
        stats: [
            { value: "~7,500", label: "Lines of TypeScript" },
            { value: "3", label: "Playable levels" },
            { value: "4", label: "Guard AI states" },
            { value: "3D", label: "Three.js" }
        ],
        context: [
            "Prison Escape is a third-person 3D stealth game. The player is inmate no. 456: they must collect three keys, open the doors and the exit gate, then reach the EXIT zone without being caught by the guards.",
            "I developed the whole game in TypeScript, with Three.js for 3D rendering and React for the menus and interface. It runs in the browser or as a desktop application thanks to Electron.",
            "The highlight of the project is the guards' artificial intelligence: they patrol, become suspicious, chase the player by coordinating their roles and search when they lose sight."
        ],
        objectives: [
            "Create a complete 3D game in the browser",
            "Program a believable, coordinated guard AI",
            "Cleanly separate game logic from 3D rendering",
            "Polish the atmosphere: menus, sounds, music and interface"
        ],
        features: [
            "Third-person movement with a follow camera",
            "AI guards: patrol, suspicion, chase and search",
            "Other inmates with their own behavior (wander, flee, hide)",
            "Alert gauge that makes guards more vigilant",
            "Story mode: 3 playable levels with saved progress",
            "Radar minimap, music, sound effects and options menu"
        ],
        architecture: [
            { label: "Game logic", text: "2D engine independent of rendering (1,178 lines): map grid, movement, collisions, AI, keys, doors, win and lose conditions." },
            { label: "3D rendering", text: "Three.js: scene, lights, shadows, spring-arm camera, procedurally animated FBX models (leg and arm bones) and scenery generated in code." },
            { label: "Interface", text: "React 19: game state machine (menu, loading, playing, caught, escaped), HUD with keys and alert gauge, minimap and options." },
            { label: "Audio", text: "Ambient music and sound effects (footsteps, jumps, doors) with WebAudio for minimal latency." },
            { label: "Tools", text: "TypeScript in strict mode, Vite for development and Electron for the desktop application." }
        ],
        sections: [
            { title: "Menus", text: "The main menu sets the mood with searchlights, a watchtower, a surveillance camera effect and dedicated music. Options control camera sensitivity and music and effects volume, saved in the browser.", images: ["01-menu-principal", "02-credits", "03-options"] },
            { title: "Choosing a game", text: "Story mode progresses level by level: the Yard (outdoors, 6 guards), Block A and the Showers (indoors). Each win unlocks the next level. A loading screen shows progress while the 3D models are prepared.", images: ["04-modes-de-jeu", "05-selection-stages", "06-chargement"] },
            { title: "Gameplay", text: "The player starts in their cell and moves with ZQSD or the arrow keys, jumps with Space and opens doors with E. Guards spot the player in their field of view or hear them when running too close. They share roles during a chase: one follows, another cuts off the route, a third flanks. Hiding in a cell makes them lose the trail.", images: ["07-stage-1-cellule", "08-deplacement-joueur", "09-exploration-prison", "11-exploration-suite"] }
        ],
        challenges: [
            { title: "Coordinated AI", text: "Four states (patrol, suspicion, chase, search) and three chase roles. Nearby guards are alerted by “radio” when one of them spots the player." },
            { title: "Performance", text: "Grid-based collisions instead of a physics engine, capped resolution, simplified shadows and scenery animated every other frame to stay smooth." },
            { title: "3D models", text: "The FBX models were exported lying down and without usable animation: I stood them up and animated them in code." }
        ],
        learnings: [
            "Programming a game loop and behavioral AI",
            "Mastering Three.js and real-time 3D rendering",
            "Architecting a large TypeScript project"
        ]
    },

    devmobile: {
        stats: [
            { value: "15", label: "Mobile screens" },
            { value: "28", label: "API endpoints" },
            { value: "2", label: "Profiles" },
            { value: "JWT", label: "Authentication" }
        ],
        context: [
            "Emploi Public is a mobile recruitment app connecting candidates and employers. Employers publish job offers; candidates search them, apply with a cover letter and follow their applications.",
            "When an employer accepts an application, a contract is created automatically and both parties are notified. A rejection must be justified, so the candidate knows why.",
            "The mobile app is built with React Native, Expo and TypeScript. It talks to a Laravel REST API secured with JWT tokens."
        ],
        objectives: [
            "Simplify job search and recruitment on mobile",
            "Automate the step from application to contract",
            "Secure the exchanges between the app and the server",
            "Offer a smooth experience (instant search, refresh, notifications)"
        ],
        features: [
            "Sign-up as a candidate or an employer",
            "Job search with filters (category, location, type, remote work, salary)",
            "Application with cover letter",
            "Favorites and application tracking",
            "Employer: publish, edit and close offers",
            "Accept (contract generated) or reject an application with a reason",
            "Notifications with unread badge"
        ],
        architecture: [
            { label: "Mobile app", text: "React Native 0.81, Expo 54, React 19 and TypeScript. Tab navigation (Home, Notifications, Contracts, Employer, Profile), 15 screens and 9 API services." },
            { label: "API", text: "Laravel 10: 7 controllers, 28 REST endpoints with a uniform response format and messages in French." },
            { label: "Database", text: "MySQL: users, categories, offers, applications, favorites, notifications and contracts." },
            { label: "Security", text: "JWT authentication: the token is stored on the phone and added to every request by an Axios interceptor. Ownership checks on offers, applications and contracts." }
        ],
        sections: [
            { title: "Authentication", text: "Users log in or create an account by choosing their profile. An employer must give their company name. After login, the app shows the tabs that match the profile.", images: ["01-authentification"] },
            { title: "Candidate space", text: "The candidate browses and filters offers; the search updates as they type. On an offer, they apply with a cover letter. The app checks that they have not already applied and that the offer is still open. They then follow their applications and manage their profile.", images: ["02-candidat-offres", "03-candidat-candidature", "04-candidat-profil"] },
            { title: "Employer space", text: "The employer publishes offers (salary, contract type, level, location, remote work, deadline) and reviews the applications received. On acceptance, a contract is created automatically with a unique number and a start date. On rejection, they must write a justification that is sent to the candidate.", images: ["05-employeur-offres", "06-employeur-candidatures-contrats", "07-employeur-profil"] }
        ],
        challenges: [
            { title: "Securing a mobile API", text: "Setting up JWT, storing the token on the phone and logging out automatically when it expires." },
            { title: "Data consistency", text: "Acceptance, notification and contract creation happen in one transaction: either everything succeeds or nothing is saved." }
        ],
        learnings: [
            "Developing a cross-platform mobile app with React Native",
            "Designing and securing a REST API",
            "Writing complete technical documentation in LaTeX"
        ]
    },

    java: {
        stats: [
            { value: "24", label: "Java classes" },
            { value: "5", label: "Entities" },
            { value: "3", label: "Roles" },
            { value: "PDF", label: "Report card" }
        ],
        context: [
            "School management is a desktop application handling a school's academic life: students, teachers, modules with their coefficients, and grades.",
            "It automatically computes each student's weighted average, assigns a status (passed, resit or repeat year) and generates a PDF report card.",
            "The application is built with Java 21, JavaFX for the interface and Hibernate for MySQL access. It follows a layered architecture: model, data access (DAO), services and controllers."
        ],
        objectives: [
            "Apply object-oriented programming to a real project",
            "Use an ORM (Hibernate) for data persistence",
            "Build a desktop interface with JavaFX",
            "Automate average calculation and report cards"
        ],
        features: [
            "Login with three roles: administrator, teacher and student",
            "Management of students, teachers and modules with search",
            "Grade entry by teachers on their own modules",
            "Overall average weighted by coefficients",
            "Status: Passed (≥ 10), Resit, Repeat year",
            "PDF report card generated with iText"
        ],
        architecture: [
            { label: "Model", text: "5 JPA entities: Etudiant (student), Enseignant (teacher), Module, Inscription (enrollment) and Note (grade). An enrollment links a student to a module and holds their grades." },
            { label: "Data access", text: "Hibernate 5.6 with a generic DAO (save, delete, find) and 5 specialized DAOs, with transaction management." },
            { label: "Services", text: "AuthService for login and SchoolService for business logic: enrollments, grades, averages and checking that all grades are entered." },
            { label: "Interface", text: "JavaFX 21: 8 FXML views with their controllers and a CSS stylesheet. Tabs are enabled according to the user's role." },
            { label: "Tools", text: "Maven for dependencies and builds, MySQL for the database and iText 7 for PDFs." }
        ],
        sections: [
            { title: "Login", text: "Users log in and the application adapts the tabs to their role. The administrator manages everything, the teacher goes straight to grade entry, and the student only sees their averages and dashboard.", images: ["01-connexion"] },
            { title: "Academic management", text: "Each tab shows a table with a detail form: select a row, edit, save. A search box filters quickly. A module that already has grades cannot be deleted, to protect the data.", images: ["02-etudiants", "03-enseignants", "04-modules"] },
            { title: "Averages and dashboard", text: "The overall average weights each module average by its coefficient. The dashboard shows each student's status in color: green for passed, yellow for resit, red for repeat year. The administrator generates the PDF report card only once all grades have been entered.", images: ["06-moyennes", "07-tableau-de-bord"] }
        ],
        challenges: [
            { title: "Data loading with Hibernate", text: "Relationships between entities caused lazy loading errors. I adjusted the loading strategies for grades." },
            { title: "Reliable report card", text: "Before generating a report card, the application checks that no grade is missing and lists the pending modules with their teacher." }
        ],
        learnings: [
            "Structuring a layered Java application (MVC and DAO)",
            "Mastering Hibernate and object-relational mapping",
            "Generating PDF documents with iText"
        ]
    },

    "systeme-distribue": {
        stats: [
            { value: "2", label: "API instances" },
            { value: "3", label: "Docker containers" },
            { value: "7", label: "Endpoints" },
            { value: "Group 7", label: "Team project" }
        ],
        context: [
            "This distributed systems project answers a question every company doing AI faces: how do you put a machine learning model into production reliably, and able to handle many requests?",
            "We trained a Random Forest model and exposed it through a FastAPI API. The API runs as two identical instances behind an Nginx gateway that spreads the requests. If one instance is overloaded, the other takes over.",
            "A web console lets you send data to score and displays the results, along with the name of the server that answered. The whole infrastructure starts with a single Docker Compose command."
        ],
        objectives: [
            "Serve a machine learning model through a REST API",
            "Balance the load across several instances",
            "Containerize the whole infrastructure",
            "Monitor the service (health, metrics, latency)"
        ],
        features: [
            "Random Forest model trained with scikit-learn",
            "FastAPI API with automatic Swagger documentation",
            "Two instances behind an Nginx load balancer",
            "Batch scoring from CSV or JSON",
            "Health endpoints and Prometheus metrics",
            "Rate limiting and optional API key",
            "Web scoring console"
        ],
        architecture: [
            { label: "Model", text: "RandomForestClassifier (50 trees, depth 8) trained on 12 features. Saved with its metadata (version, number of features, SHA-256 fingerprint)." },
            { label: "API", text: "FastAPI: /predict, /predict/from-text (CSV, JSON or business format), /health, /ready and /metrics. Each response states which server handled it and a request ID." },
            { label: "Load balancing", text: "Nginx 1.27 with the “least_conn” strategy: each request goes to the instance with the fewest active connections." },
            { label: "Containers", text: "Docker Compose with 3 services: the Nginx gateway and two API instances built from the same image. The model is trained during the image build." },
            { label: "Observability", text: "Prometheus metrics (request count, latency histogram) and logging of each request's response time." }
        ],
        sections: [
            { title: "Scoring console", text: "The web console presents the architecture and accepts data as CSV or JSON. Ready-made examples make demos easy: short batch, business batch (age, salary, experience) and mixed classes.", images: ["01-console-scoring", "02-donnees-exemple-court"] },
            { title: "Prediction results", text: "Each row gets a probability score shown with a gauge. A badge shows which server answered (serving-1 or serving-2), which shows load balancing in action.", images: ["03-resultats-exemple-court", "05-resultats-lot-metier", "07-resultats-classes-variees"] },
            { title: "API documentation", text: "FastAPI automatically generates interactive Swagger documentation: every endpoint can be tested from the browser.", images: ["08-api-swagger", "09-api-endpoint-predict"] }
        ],
        challenges: [
            { title: "Load balancing", text: "Choosing the right Nginx strategy and forwarding the right headers to know which server handled each request." },
            { title: "Varied input formats", text: "Accepting CSV with different separators, JSON or a business format, and adapting the number of features automatically." },
            { title: "Load testing", text: "An asynchronous benchmark script sends hundreds of requests in parallel and measures throughput and latencies (median, p95)." }
        ],
        learnings: [
            "MLOps basics: going from a model in a notebook to a production service",
            "Containerizing an architecture with Docker Compose",
            "Understanding load balancing and observability"
        ]
    },

    "road-damage": {
        stats: [
            { value: "4", label: "Damage classes" },
            { value: "38,385", label: "RDD2022 images" },
            { value: "62.9%", label: "mAP@50 (test set)" },
            { value: "Capstone", label: "EMSI team project" }
        ],
        context: [
            "Road maintenance starts with inspection, and inspecting by eye is slow, costly and depends on the inspector. This capstone project (EMSI) shows that a first screening can be automated: from one photo of a road, the application finds the damage, locates it and rates how bad it is.",
            "A YOLOv8s model was fine-tuned on RDD2022, a public dataset of 38,385 road images annotated with four kinds of damage: longitudinal cracks (D00), transverse cracks (D10), alligator cracking (D20) and potholes (D40). Training ran offline on a Kaggle GPU, and only the resulting weights file is used by the application.",
            "A FastAPI backend runs the model, computes a Road Damage Score from 0 to 100 and stores every analysis in SQLite. A React interface shows the annotated image, the score, a history and a dashboard."
        ],
        objectives: [
            "Detect and locate four types of road damage in a photo",
            "Rate the road with a simple score from 0 to 100 and a severity level",
            "Keep a searchable history of every analysis",
            "Expose the model through a documented REST API",
            "Keep the application usable even when the model file is missing"
        ],
        features: [
            "YOLOv8s detection with a class, a confidence and a bounding box for each damage",
            "Road Damage Score with four severity levels: Good, Moderate, Degraded, Critical",
            "Upload of JPG, PNG or WebP images up to 25 MB, with an adjustable confidence threshold",
            "Annotated image returned with the result",
            "History with severity filter, detail view and deletion",
            "Dashboard with totals, average score and damage distribution",
            "Degraded mode: the history keeps working and /predict answers with a clear 503 error"
        ],
        architecture: [
            { label: "Model", text: "YOLOv8s fine-tuned from yolov8s.pt for 50 epochs at 640 px on RDD2022 (26,869 train, 5,758 validation and 5,758 test images). Test results: precision 65.9%, recall 59.1%, mAP@50 62.9%, mAP@50-95 34.4%." },
            { label: "API", text: "FastAPI with 7 routes: /, /health, /predict, /history, /history/{id} (read and delete) and /stats. Files are checked for format and size, and responses follow Pydantic schemas." },
            { label: "Score", text: "Score = min(100, 100 × Σ weight × confidence × √area), with weights D00 = 1.0, D10 = 1.2, D20 = 2.0 and D40 = 3.5. The square root keeps a very large box from dominating." },
            { label: "Database", text: "SQLite with two linked tables, analyses and detections, joined by a foreign key with cascade delete." },
            { label: "Interface", text: "React, TypeScript and Vite: dashboard, analysis and history pages that talk to the API only." }
        ],
        sections: [
            { title: "Dashboard", text: "The dashboard summarizes every analysis: number of inspections, damage found, average score, critical zones and the share of each damage type.", images: ["01-tableau-de-bord"] },
            { title: "Analyzing a photo", text: "The user picks an image and a confidence threshold, then starts the analysis. The model runs once on the server and the result comes back within a few seconds.", images: ["02-analyse-televersement", "03-resultat-detection"] },
            { title: "Reading the result", text: "The annotated image shows each box with its class and confidence. The gauge gives the Road Damage Score and its severity level, and the table lists every detection with its relative area and position.", images: ["04-detail-degradations"] },
            { title: "History and API", text: "Every analysis is saved. The history can be filtered by severity, opened or deleted. The API documentation is generated automatically, so each route can be tested from the browser.", images: ["05-historique", "06-api-swagger"] }
        ],
        challenges: [
            { title: "Unbalanced classes", text: "Longitudinal cracks are almost three times more frequent than alligator cracking in the test set, which makes the rarer classes harder to learn." },
            { title: "Precision against recall", text: "A lower confidence threshold finds more damage but raises false alarms. The application uses 0.25 and lets the user change it." },
            { title: "Offline training, local use", text: "Training needs a GPU on Kaggle while the application runs on a laptop, so the only link between the two is the weights file and a degraded mode when it is absent." }
        ],
        learnings: [
            "Fine-tuning an object detector and reading its metrics (precision, recall, mAP, confusion matrix)",
            "Designing a layered REST API with validation, error codes and tests (9 pytest tests)",
            "Being honest about limits: the score is an indicator, not an engineering assessment"
        ]
    },

    "urbanmap-gen": {
        stats: [
            { value: "3", label: "Models compared (A, B, C)" },
            { value: "0.433", label: "Best road IoU (test set)" },
            { value: "1,098", label: "Test images" },
            { value: "Group of 4", label: "EMSI team project" }
        ],
        context: [
            "A map is drawn from aerial photos, but can a model learn to draw it? This EMSI project (sheet 06) trains Pix2Pix, a conditional GAN, to turn a 256 × 256 aerial image into a stylized road map, then checks whether the roads on the generated map are really usable.",
            "That check is the important part: a map can look good while its roads are broken or invented. So each generated map goes through the same road extraction as the real map, and the two road masks are compared with IoU and F1.",
            "Three models were compared: A, the reference Pix2Pix; B, with an extra edge loss; and C, which adds a road continuity term. Training ran on Google Colab, and a Streamlit demo lets you try the three models on an aerial image.",
            "My part in this group project: data preparation, the road masks, the classical computer vision baseline and the reference Pix2Pix model."
        ],
        objectives: [
            "Generate a road map from an aerial image with Pix2Pix",
            "Build a reliable road ground truth from the maps",
            "Measure whether the generated roads are usable, not only good-looking",
            "Compare a reference model with two improved variants",
            "Present the result in a simple demo"
        ],
        features: [
            "Dataset prepared at 256 px: 987 training, 109 validation and 1,098 test images, with a fixed seed",
            "Road masks obtained by HSV thresholding of the map, checked by hand on 30 tiles (30 out of 30 correct)",
            "Classical computer vision baseline (CLAHE, adaptive thresholding, morphology) as a point of comparison",
            "Pix2Pix with a U-Net generator and a PatchGAN discriminator",
            "Variant B with an edge loss (weight 15) and variant C with an added continuity term (weight 8)",
            "Evaluation with accuracy, IoU and F1 on the extracted road masks",
            "Streamlit demo with a choice between models A, B and C"
        ],
        architecture: [
            { label: "Data", text: "Maps dataset (an aerial photo and its map), cut to 256 px. Fixed seed, 987 training, 109 validation and 1,098 test images." },
            { label: "Road mask", text: "HSV threshold on the map (low 0, 0, 245 and high 180, 40, 255), followed by a small opening and closing. A manual check of 30 tiles found all 30 correct." },
            { label: "Baseline", text: "Classical approach on the aerial image alone: CLAHE contrast, adaptive thresholding and morphology. It reaches an IoU of only 0.079 on the test set." },
            { label: "Models", text: "Pix2Pix with a U-Net generator and a PatchGAN discriminator, 100 epochs. B adds an edge loss, and C adds a continuity term on top of it." },
            { label: "Evaluation", text: "The roads of each generated map are extracted like the ground truth, then compared by accuracy, IoU and F1 on 1,098 test images. Colab training took 2 h 04, 2 h 10 and 2 h 22." },
            { label: "Demo", text: "A Streamlit app loads a model's checkpoint and generates the map for an aerial image, with the other models shown for comparison." }
        ],
        sections: [
            { title: "Pipeline and road mask", text: "An aerial image goes through Pix2Pix to give a map, and the roads are extracted from that map as a binary mask. The same extraction on the real map gives the reference. The HSV threshold keeps the white road pixels.", images: ["01-pipeline-masque-routier"] },
            { title: "What the model generates", text: "Generated maps next to the aerial image and the real map. Water, green areas and main roads are well reproduced, while fine details are less sharp.", images: ["02-generation-carte"] },
            { title: "Success and failure", text: "Dense neighborhoods are the hard case: the generated map keeps only the main streets and fades the rest, while simpler scenes are rendered well.", images: ["03-reussite-et-echec"] },
            { title: "Comparing the models", text: "On 1,098 test images, B (edge loss) is the best with a road IoU of 0.433, ahead of C at 0.427 and the reference A at 0.413. The classical baseline reaches only 0.079.", images: ["04-comparaison-modeles"] },
            { title: "Streamlit demo", text: "The demo shows the aerial image, the map generated by the chosen model and a quick comparison with the other models.", images: ["05-demo-streamlit"] }
        ],
        challenges: [
            { title: "A reliable ground truth", text: "The dataset has no road mask. It is built from the map colors with an HSV threshold and checked by hand on 30 tiles before being used." },
            { title: "Good-looking is not usable", text: "A generated map can look right while its roads are broken. Measuring road IoU and F1, and not only visual quality, is what makes the comparison meaningful." },
            { title: "Small gains", text: "The two variants add only about 0.01 to 0.02 of IoU, and the continuity term did not beat the edge loss alone. It is a result worth reporting as it is." }
        ],
        learnings: [
            "Training and comparing conditional GANs (Pix2Pix, U-Net and PatchGAN)",
            "Building a measurable evaluation around a generative model",
            "Working as a team on a shared, reproducible data split"
        ]
    },

    "marketgen-ai": {
        stats: [
            { value: "6", label: "Explainable score criteria" },
            { value: "24", label: "Reference ads in the RAG base" },
            { value: "4", label: "Languages (FR, EN, AR, Darija)" },
            { value: "0.84", label: "R² of the engagement model (simulated test set)" }
        ],
        context: [
            "MarketGen AI helps a small business turn a short request (an offer, a launch, a tip) into ads ready to publish, each in the native format of its platform: text, visual and call-to-action button.",
            "The tool keeps a Brand Kit for the company (activity, audience, tone, colors, products) and uses it in every generation, so the texts sound like the brand. Ads are written for Instagram, Facebook, LinkedIn, TikTok and websites, in French, English, Arabic or Darija.",
            "What makes it more than a prompt wrapper is what surrounds the language model: a retrieval step that finds similar reference ads, an explainable quality score, a machine learning model that predicts engagement, and a local engine that keeps the app working when no LLM key is set.",
            "The screenshots below were taken in local demo mode, with no LLM key, using a fictional brand (Atlas Botanica). In that mode the texts come from the local engine, which is simpler than Gemini."
        ],
        objectives: [
            "Generate ads adapted to each platform from one short request",
            "Keep every text consistent with the brand through a Brand Kit",
            "Give a quality score that explains itself instead of a bare number",
            "Show how the AI works (retrieval, score, model metrics)",
            "Plan and export campaigns, not only single posts",
            "Keep the app usable without any paid API key"
        ],
        features: [
            "Brand Kit and product catalog, with AI-assisted pre-filling",
            "Multi-platform AI studio with four creative directions and the AIDA, PAS, Storytelling and Hook-Value-CTA methods",
            "Up to 3 variants per platform, with a realistic preview of each network",
            "One-click refinement with the score recalculated automatically",
            "Explainable score on 6 criteria, with advice and the reference ad used",
            "Visual engine: formatted images, exportable poster, video storyboard with voiceover",
            "Library of saved contents, editorial calendar, campaign plan generated by the AI and CSV export",
            "Dashboard with an AI transparency card showing the real model metrics",
            "Interface and ads in French, English, Arabic and Darija"
        ],
        architecture: [
            { label: "Web application", text: "Next.js 15 with React 19, TypeScript and Tailwind CSS 4. Prisma 6 with a SQLite database (5 tables). Sessions are signed cookies and every page and API requires a login." },
            { label: "AI service", text: "A FastAPI service in Python, called by the web app with an internal token. It exposes generation, refinement, scoring and campaign planning." },
            { label: "Retrieval (RAG)", text: "A base of 24 reference ads, one per business sector. The retrieval score mixes TF-IDF on words (55%) and on characters (45%), with a query expansion using business synonyms." },
            { label: "Language model", text: "Google Gemini writes the ads as strict JSON, with backup models and then a local engine as a last resort. User data is isolated between tags to resist prompt injection. Without a key, the demo mode uses the local engine only." },
            { label: "Score and ML", text: "An explainable NLP score on 6 criteria (hook 25, originality 20, readability 20, call-to-action 20, hashtags 10, brand 5) and a machine learning engagement model. The final score is half NLP and half ML." },
            { label: "Quality", text: "18 Python tests cover the score, the model, the retrieval, the API security and the demo mode, next to the TypeScript check." }
        ],
        sections: [
            { title: "Landing page", text: "A public page presents the product, the platforms and the languages, with sign-up and login pages that validate the forms.", images: ["01-page-accueil"] },
            { title: "Dashboard", text: "The dashboard summarizes contents created, planned and published, the progress of each campaign and the split by platform. Quick actions start a post, a video script, a product sheet or a one-week campaign.", images: ["02-tableau-de-bord"] },
            { title: "AI studio", text: "The user describes the subject, picks the format, the platforms, the creative direction and the language. The studio returns several ads per platform, each with its visual, its text and its call-to-action, shown as it would look on the network. The notice at the top says that, without an LLM key, the local engine wrote these variants.", images: ["03-studio-ia"] },
            { title: "Content library", text: "Every saved ad is searchable and filterable by platform, type and status. It can be edited, previewed, copied or deleted.", images: ["04-bibliotheque"] },
            { title: "Calendar and campaigns", text: "Contents are planned by date and platform in a monthly calendar, and campaigns show their progress. The calendar can be exported as CSV.", images: ["05-calendrier-campagnes"] }
        ],
        challenges: [
            { title: "An explainable score", text: "A single number is not useful. The score is split into six criteria with advice, and a weak text gets a weak score, with no artificial floor." },
            { title: "Training data", text: "There is no public French engagement data, so the engagement model is trained on a documented simulated dataset, plus real TikTok ads for part of the pipeline. Its metrics describe how well it learns those rules, not real-world engagement, and the project says so." },
            { title: "Never a blocked screen", text: "Gemini can be slow or unavailable. A time budget, backup models and a local engine make sure the user always gets a result." },
            { title: "Safety with user text", text: "User data goes into prompts, so it is isolated between tags, and the API is protected by an internal token and a restricted CORS policy." }
        ],
        learnings: [
            "Combining retrieval, an LLM, a score and a machine learning model in one pipeline",
            "Designing an AI product that degrades gracefully without an API key",
            "Building a full-stack app with Next.js, Prisma and a Python microservice",
            "Being honest about what simulated training data can and cannot prove"
        ]
    },

    "rihla": {
        stats: [
            { value: "5 / 5", label: "Challenge levels completed" },
            { value: "99.99%", label: "mAP50 of the plate detector (test set)" },
            { value: "82", label: "PHP test functions" },
            { value: "3", label: "Languages (FR, EN, AR)" }
        ],
        context: [
            "Rihla is a regional carpooling platform between Moroccan cities, built for subject 3 of the PFE Challenge by Education Media Company. A driver publishes a trip with several stops, and a passenger books only the portion of the road they need and pays only for it.",
            "The core difficulty is the segments. A trip from Agadir to Marrakech with a stop in Essaouira is really two segments: seats are counted for each one, a seat freed on the first part can be sold again, and the price of a portion is the sum of its segment prices.",
            "Around this core, the platform covers the whole journey: search, booking, refunds, reviews after the trip, a driver space, a price suggestion made by a machine learning model, and a strict vehicle check by an AI service that compares the plate on the car photo, the plate typed by the driver and the number on the registration card.",
            "The screenshots show the real application running locally with demo data (fictional accounts, in French). The vehicle photos of the AI check are fictional demo data, and the payment is simulated: no real payment is made."
        ],
        objectives: [
            "Let a driver publish a trip with stops and let passengers book a portion of it",
            "Never sell more seats than the car has, even with simultaneous bookings",
            "Show the real road route and price each portion fairly",
            "Suggest a price per seat with a machine learning model, without ever imposing it",
            "Check that a vehicle is real and consistent with its registration card before it can be used",
            "Build trust with reviews on both sides, only after a completed trip",
            "Offer the whole interface in French, English and Arabic"
        ],
        features: [
            "Search by departure, arrival, date and number of seats: trips that go through both cities are found, even when the driver's trip is longer",
            "Trips with stops: each passenger pays the sum of the segment prices they travel, and seats are counted per segment",
            "Pessimistic write lock when booking, so two simultaneous bookings cannot take the same seat",
            "Road route drawn with OSRM on a Leaflet map, with Nominatim geocoding; a straight line multiplied by 1.25 is the fallback",
            "Simulated payment with a reference, and a refund policy: 100% more than 24 h before, 50% between 24 h and 2 h, 0% after; a driver cancellation refunds 100%",
            "Driver confirms the departure and the arrival of the trip; reviews open once the trip is completed",
            "Reviews on both sides: the passenger rates the driver and the driver rates each passenger, with a public profile showing the average and the comments",
            "One account with a passenger mode and a driver mode",
            "Price suggestion per segment by a Random Forest, applied in one click and never imposed",
            "AI vehicle check: front and rear photos, plate read on the rear photo, registration card recto and verso",
            "Optional ID card (CNIE) and driving licence photos in the profile, kept private",
            "Interface in French, English and Arabic with right-to-left layout, Docker setup and an INSTALL guide"
        ],
        architecture: [
            { label: "Web application", text: "Symfony 7.4 on PHP 8.2 with Doctrine and MySQL. Twig templates with AssetMapper and Stimulus / Turbo for the interactions. A single account switches between passenger and driver modes." },
            { label: "Booking rules", text: "Seats are a stock per segment, not per trip. Booking runs in a transaction with a pessimistic write lock on the trip, and free seats are recomputed per segment while the lock is held. The refund policy and the seat calculator are separate domain classes covered by tests." },
            { label: "Maps", text: "Leaflet for the map, OSRM for the road route and the distance, Nominatim for geocoding. Results are cached, and the publication never depends on these APIs." },
            { label: "Price suggestion", text: "A small Python service (port 5001) with a Random Forest from scikit-learn, trained on 8,000 simulated segments plus the real segments of the database (weighted 3 times). Mean absolute error of 7.4 MAD on the simulated hold-out set. If the service is down, slow or inconsistent, Symfony falls back to 0.33 MAD per km and says so." },
            { label: "Vehicle check", text: "The same Python service exposes /validate-vehicle. Backends in order: an optional OpenAI model, then local models (YOLOv8n for the car, a fine-tuned YOLOv8n for the plate, EasyOCR for the text), then simple image rules. Symfony is strict: without the AI service, no vehicle photo is accepted." },
            { label: "Plate detector", text: "YOLOv8n fine-tuned on a public CC0 dataset of 1,596 photos of Moroccan plates (1,278 train, 159 validation, 159 test), 30 epochs at 512 px. Test set: precision 99.2%, recall 100%, mAP50 99.99%, mAP50-95 83.3%." },
            { label: "Quality", text: "82 PHP test functions cover the refund policy, seat calculation, booking service, OSRM and Nominatim clients, the price suggester, the registration match and the vision checker, plus Python tests for the ML service." }
        ],
        sections: [
            { title: "Home and search", text: "The home page shows the map and the search form. The passenger picks a departure, an arrival, a date and a number of seats, and gets the offers that go through both cities.", images: ["01-carte-accueil", "02-recherche-trajets"] },
            { title: "Trip details: stops, segments and price", text: "The page draws the road route on the map, lists the stops with their times and shows the price and the free seats of each segment. The passenger picks where to get on and off, and the total is the sum of the segments they travel.", images: ["03-detail-trajet-segments"] },
            { title: "Bookings, refunds and reviews", text: "Passengers follow their bookings and cancel them, with a refund that depends on the time left before departure. After a completed trip, they can rate the driver with stars and a comment, and the driver can rate each passenger. Ratings feed the public profile.", images: ["04-reservations-passager", "05-avis-apres-trajet", "06-profil-public-et-avis"] },
            { title: "Driver space", text: "The driver sees their trips, the seats booked and the expected revenue. On each trip, the passengers are listed with their portion and their phone number, and the driver confirms the departure and then the arrival. Only then do reviews open.", images: ["07-espace-conducteur", "08-trajet-conducteur-passagers"] },
            { title: "Publishing a trip with a suggested price", text: "The driver picks a vehicle, the stops and the times. For each segment, the model suggests a price with a range and the estimated distance, applied in one click. The driver stays free to type another price.", images: ["09-publier-prix-conseille"] },
            { title: "AI check of the vehicle", text: "To add a vehicle, the driver gives the brand, model and plate, front and rear photos and both sides of the registration card. If the plate typed does not match the number read on the card, the vehicle is refused with a clear message. When everything is consistent, it is added to the list.", images: ["10-vehicule-refuse-par-ia", "11-vehicule-accepte"] },
            { title: "How the vehicle check works", text: "The service checks that the front and rear photos show a real car, locates the plate on the rear photo with the fine-tuned detector, reads it with EasyOCR and compares it with the plate typed by the driver. It then reads the registration card and compares the number again. The Arabic letter of a Moroccan plate cannot be read by the Latin OCR, so the digits and the region code are compared. The brand only raises a warning.", images: ["12-controle-ia-du-vehicule-en"] },
            { title: "The plate detector", text: "YOLOv8n pre-trained on COCO finds cars but has no plate class. It was fine-tuned on a public dataset of Moroccan plates. The curves show the losses going down over 30 epochs while precision, recall and mAP50 reach about 1.0 on validation. The dataset is homogeneous, so a high score here does not guarantee the same result on any photo.", images: ["13-detecteur-plaques-entrainement"] },
            { title: "Profile and identity documents", text: "The profile holds the name, the phone number, a short presentation, and optional photos of the ID card (CNIE) and of the driving licence, recto and verso. They stay private on the account. They are stored but not analysed by the AI.", images: ["14-compte-cnie-permis"] },
            { title: "Three languages, right to left", text: "The whole interface switches between French, English and Arabic, and the Arabic version mirrors the layout from right to left.", images: ["15-interface-arabe"] }
        ],
        challenges: [
            { title: "Seats per segment", text: "A seat is not just taken or free: it depends on the part of the road. Counting seats per segment and locking the write when booking is what prevents overbooking." },
            { title: "Trusting a vehicle without a human", text: "Checking a car, a plate and a registration card automatically needs several models working together. The result is strict where it is reliable (plate against card) and only a warning where it is not (the brand read by OCR)." },
            { title: "Reading Moroccan plates", text: "The central letter of a Moroccan plate is Arabic and the OCR reads Latin text. A dedicated plate detector localizes the plate first, and the comparison uses the digits and the region code." },
            { title: "A useful price model with little real data", text: "There are few real trips yet, so the model is trained mostly on simulated data. Its error measures how well it follows the documented rules, not the market, and the project says so." },
            { title: "A demo that does not depend on the cloud", text: "The vehicle check and the price suggestion run locally. An OpenAI model is only an option." }
        ],
        learnings: [
            "Modeling business rules (segments, refunds, reviews) and testing them",
            "Handling concurrency with a pessimistic lock",
            "Combining object detection, OCR and business rules in a single check",
            "Fine-tuning a YOLOv8n detector on a public dataset and reading its metrics honestly",
            "Connecting a Symfony application to a Python ML service with a clean fallback"
        ]
    },

    bi: {
        stats: [
            { value: "112,650", label: "Fact rows" },
            { value: "6", label: "Dimensions" },
            { value: "8", label: "Talend jobs" },
            { value: "3", label: "Currencies" }
        ],
        context: [
            "This Business Intelligence project, built by a team of three, creates a complete data warehouse for Olist, a Brazilian e-commerce platform. The raw data (orders, products, customers, reviews, geolocation) is spread across several CSV files, some with more than a million rows.",
            "We designed a star schema fed by Talend ETL jobs and loaded everything into PostgreSQL. The warehouse analyzes sales by product, category, period and region, tracks delivery times and converts amounts into several currencies.",
            "The OLAP analyses are written in SQL (ROLLUP and CUBE) and the results are presented in a Power BI dashboard connected directly to the warehouse."
        ],
        objectives: [
            "Design a star schema data warehouse",
            "Automate extraction, transformation and loading (ETL)",
            "Keep the history of product category changes",
            "Provide key indicators for decision making"
        ],
        features: [
            "7 Talend jobs for the dimensions and the fact table",
            "Product history tracking (SCD type 2)",
            "Amount conversion into reais, dollars and euros",
            "Sales, customer, delivery and satisfaction KPIs",
            "OLAP analyses: ROLLUP year / quarter / month, CUBE category / state",
            "Power BI dashboard"
        ],
        architecture: [
            { label: "Sources", text: "Olist dataset: about 99,000 orders, 112,650 order lines, 32,951 products, 1 million geolocation points, plus exchange rates in JSON." },
            { label: "Star schema", text: "Sales fact table (one row per ordered item) with quantity, price, shipping cost and amounts in 3 currencies. 6 dimensions: time, product, category, customer, location and currency." },
            { label: "ETL", text: "Talend Open Studio 7.3: reading CSV and JSON, tMap transformations, deduplication, key lookups in the dimensions and loading into PostgreSQL." },
            { label: "Warehouse", text: "PostgreSQL (olist_dw database), managed with pgAdmin. The product dimension keeps history with start and end dates and a current-version flag." },
            { label: "Reporting", text: "OLAP queries in SQL and a Power BI dashboard connected directly to PostgreSQL." }
        ],
        sections: [
            { title: "Dashboard", text: "The Power BI dashboard shows the key indicators: total revenue, number of sales, average basket and number of customers. It also tracks monthly revenue and its breakdown by Brazilian state.", images: ["01-indicateurs-cles", "02-ca-par-mois-et-etat"] },
            { title: "OLAP analysis", text: "ROLLUP computes revenue at every level of the time hierarchy (year, quarter, month) in a single query: you can drill down from the yearly total to the monthly detail.", images: ["03-cube-olap-annee-trimestre-mois"] },
            { title: "Modeling and ETL", text: "The star schema puts the fact table at the center, linked to the 6 dimensions. The Talend jobs load the dimensions first, then the fact table by looking up the right keys. The final result is checked in PostgreSQL.", images: ["04-modele-en-etoile", "05-etl-talend-chargement-faits", "06-etl-talend-dimensions", "07-entrepot-postgresql"] }
        ],
        challenges: [
            { title: "Row explosion", text: "A badly configured join produced 2.3 million rows instead of 112,650. We fixed it with Talend's “Unique Match” option." },
            { title: "Dirty data", text: "Quotes in identifiers, invalid number formats in reviews, duplicates: each problem needed its own cleaning rule." },
            { title: "History tracking", text: "Implementing a slowly changing dimension (SCD 2) to keep the history of product categories." }
        ],
        learnings: [
            "Designing a data warehouse from start to finish",
            "Mastering a professional ETL tool (Talend)",
            "Turning raw data into indicators that support decisions"
        ]
    },

    "anapec": {
        stats: [
            { value: "3", label: "Spaces (candidate, company, admin)" },
            { value: "84.5%", label: "Fine-tuned model accuracy (test)" },
            { value: "12", label: "ESCO sectors" },
            { value: "Azure", label: "Deployed online" }
        ],
        context: [
            "ANAPEC is a job placement platform inspired by the Moroccan employment agency. It connects three users: the candidate, who uploads a CV; the company, which publishes job offers; and the administrator, who oversees accounts and the job market.",
            "The candidate does not fill in a form: they upload a PDF or Word CV, and the application extracts skills, experience, diploma and languages. It also checks that the CV carries the account holder's name and matches the declared sector.",
            "For each offer, a multilingual embedding model compares the CV sentences with the required skills and computes a score out of 100 that is always explained: every validated skill comes with the CV sentence that proves it, and missing skills are listed separately.",
            "The screenshots show the real application deployed on Azure, with fictitious demo accounts and CV."
        ],
        objectives: [
            "Read a PDF or Word CV without the candidate typing it again",
            "Compute an explained match score between a CV and a job offer",
            "Rank the applications a company receives automatically",
            "Detect inconsistencies: someone else's CV, or a declared sector that does not match the content",
            "Deploy the platform online with a managed database"
        ],
        features: [
            "Public portal with job search by title, city and sector",
            "CV reading from PDF or DOCX, with Tesseract OCR for scanned documents",
            "Rejection of documents that are not CVs, and identity check",
            "Score out of 100: skills (50), experience (20), diploma (15) and languages (15)",
            "Proof shown for each validated skill, and a list of missing skills",
            "Cover letter that can be edited before the application is sent",
            "Company space: offer publishing and applications ranked by score",
            "Administrator space: accounts, consistency alerts and job market dashboard"
        ],
        architecture: [
            { label: "Model", text: "paraphrase-multilingual-MiniLM-L12-v2 (Sentence-Transformers), fine-tuned on occupation / skill pairs from the European ESCO taxonomy. On the test set (6,062 pairs), accuracy rises from 78% to 84.5% and correct ranking from 87% to 92.7%." },
            { label: "Data", text: "ESCO 1.2.1 in French, grouped into 12 sectors: 1,348 occupations and 9,893 skills. The train / test split is done by occupation to avoid leakage." },
            { label: "API", text: "FastAPI, SQLAlchemy 2 and PostgreSQL, JWT authentication and server-side role checks: a company only sees the applications to its own offers." },
            { label: "Interface", text: "React 19 and Vite, with three separate spaces and a public portal." },
            { label: "Deployment", text: "Docker images published to Azure Container Registry and run on Azure Container Apps (scaled to zero when idle), with Azure Database for PostgreSQL. Code quality tracked with SonarQube and GitHub Actions continuous integration." }
        ],
        sections: [
            { title: "Public portal", text: "The home page shows the latest offers and the sectors that are hiring. A visitor can search offers without an account, then sign in to apply.", images: ["01-accueil", "02-offres"] },
            { title: "CV reading", text: "The candidate uploads a CV. The application extracts skills, experience (internships and jobs counted separately), diploma and languages, then checks identity and sector.", images: ["03-profil-cv"] },
            { title: "Explained score", text: "On an offer, the score is broken down by criterion. Each validated skill is backed by a sentence from the CV, and missing skills are shown separately.", images: ["04-analyse-offre", "05-competences-preuves"] },
            { title: "Company and administrator spaces", text: "The company sees its applications ranked by match score, with the skills found, and can shortlist or reject a candidate. The administrator follows accounts, offers and alerts.", images: ["06-candidatures-classees", "07-admin-tableau-de-bord"] }
        ],
        challenges: [
            { title: "Very different CVs", text: "Two-column layouts, headings in French or English, dates such as \"Jan. 2022 – present\": extraction had to be made robust to all these formats." },
            { title: "A score that stays explainable", text: "A score alone convinces neither the candidate nor the recruiter: every point gained or lost is linked to a skill and a CV sentence." },
            { title: "Deploying an AI model on a small budget", text: "The model needs about 2 GB of memory. The Docker image uses the CPU build of PyTorch and the API scales to zero when idle, to stay within a student budget." }
        ],
        learnings: [
            "Fine-tune an embedding model and evaluate it on a test set split by occupation",
            "Build a role-secured API with FastAPI, JWT and PostgreSQL",
            "Deploy a containerized application on Azure (Container Apps, Container Registry, PostgreSQL)",
            "Work as a team with Git, GitHub, SonarQube and continuous integration"
        ]
    }
};
