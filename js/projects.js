// All my projects. main.js builds the project sections from this list:
// - index.html shows the ones with featured: true (max 5) as the Starting Five
// - roster.html shows every project
//
// status: 'Live', 'Live prototype', 'Finished', 'In progress' or 'In planning'
// use "plan" for something not built yet, "solution" for something finished
// images: put the pictures in assets/projects/ and list the paths, like ['assets/projects/gym-1.webp', 'assets/projects/gym-2.webp']
//   the first one is the big picture, the rest show as small thumbnails you can click
//   while the list is empty the site shows image placeholders
//   an image can also be { src: '...', alt: 'what the picture shows' }
// note: a short line under the summary. rows: extra { label, text } rows
// links look like { label: 'Live site', url: 'https://...' }

window.PROJECTS = [
  {
    number: '01',
    title: 'Laced',
    kind: 'Gym Management System',
    status: 'Live prototype',
    featured: true,
    summary: 'A phone-first gym management system for small gyms that still run on paper. Front-desk staff check members in, sell and renew plans, and record cash and GCash payments. The owner gets revenue reports, payroll and an activity log.',
    note: 'Deployed and working, but no real members use it yet. A trial run with the gym is planned. Screenshots show demo data.',
    problem: 'A local gym runs everything on paper. Members sign a handwritten logbook, memberships are paper cards whose expiry is easy to miss (so expired members walk in), and there is no single record of cash and GCash payments, so the owner cannot see revenue or growth.',
    solution: 'A web app that runs on any phone. Staff search a member and see a large Active, Expiring or Expired status, and expired members get a Renew button instead of Check in. Every payment is tied to the staff member who took it, prices come from the server so they cannot be changed at the desk, mistakes are voided with a reason and never deleted, and the day closes with a blind cash count. The owner gets revenue reports, payroll with SSS, PhilHealth, Pag-IBIG and withholding tax worked out, an activity log and CSV backups.',
    role: 'Full stack, solo project: design, database, front end, security, testing and deployment',
    rows: [
      { label: 'Security and privacy', text: 'The database itself enforces who can see what, so staff cannot see revenue even by going around the app. Two-step sign-in, and member data can be deleted on request in line with the Philippine Data Privacy Act. 136 automated tests cover these rules.' }
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel', 'Vitest', 'GitHub Actions'],
    images: [
      { src: 'assets/projects/laced-1.webp', alt: 'Laced landing page: gym management for small gyms still on paper, built for Philippine gyms' },
      { src: 'assets/projects/laced-2.webp', alt: 'Laced owner dashboard with money collected today, check-ins, revenue trends and renewals due (demo data)' },
      { src: 'assets/projects/laced-3.webp', alt: 'Laced: off paper in three steps, next to the phone members list showing active, expiring and expired plans (demo data)' },
      { src: 'assets/projects/laced-4.webp', alt: 'Laced closing section: move your gym off the paper logbook, with request a demo and sign in buttons' }
    ],
    links: [
      { label: 'Live site', url: 'https://laced-lp.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/zleww/laced_lp' }
    ]
  },
  {
    number: '02',
    title: 'Trimmed',
    kind: 'Barbershop Booking & Management System',
    status: 'Live prototype',
    featured: true,
    summary: 'Customers book online, and the owner, front desk and barbers run the day from one app. Built for a barbershop with more than one branch.',
    note: 'Both apps are deployed and working. No real customers or shop staff use it yet. Screenshots show test data.',
    problem: 'Shops that run bookings, walk-ins, sales, stock and attendance on paper or chat apps end up with double bookings and no clear picture of the day.',
    solution: 'Customers pick a branch, service, barber and time, send a request, and the shop confirms it. They can ask to move or cancel a booking, rate a cut afterwards, browse products with stock status, and sign in with email or username. The desk and barbers get a queue with check-in, a sale dialog (cash, GCash, Maya, tips), walk-ins, and a blind cash count when closing the day. The owner gets a dashboard with sales, a calendar and insights, branch stats, staff accounts, product inventory, attendance and CSV exports.',
    role: 'Full stack, solo project: design, front end, back end, database, testing, deployment and documentation',
    rows: [
      { label: 'Two apps, one database', text: 'A booking site for customers and a staff app for the owner, front desk and barbers, both on the same Supabase database. Four roles: owner, desk, barber and customer. Anyone on staff can turn on two-step sign-in.' },
      { label: 'Under the hood', text: '18 SQL migrations and 171 automated tests (Vitest with PGlite) for the database rules. The plan and notes are in docs/plan.md in the main repo.' }
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'GSAP', 'Vitest', 'Vercel', 'GitHub'],
    images: [
      { src: 'assets/projects/trimmed-1.webp', alt: 'Trimmed landing page: your barbershop, from the first booking to the final count, with the booking and staff apps on a phone, laptop and tablet' },
      { src: 'assets/projects/trimmed-2.webp', alt: 'Trimmed how it works: one booking from start to finish, with the barber bookings screen on a phone' },
      { src: 'assets/projects/trimmed-3.webp', alt: 'Trimmed owner dashboard with sales today, a seven-day sales chart and recent sales (test data)' },
      { src: 'assets/projects/trimmed-4.webp', alt: 'Trimmed owner dashboard with sales by barber, top services, an appointments calendar and quick insights (test data)' }
    ],
    links: [
      { label: 'Booking site', url: 'https://trimmed-ten.vercel.app' },
      { label: 'Staff app', url: 'https://trimmed-staff.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/zleww/Trimmed' },
      { label: 'GitHub (staff app)', url: 'https://github.com/zleww/Trimmed-staff' },
      { label: 'GitHub (landing page)', url: 'https://github.com/zleww/Trimmed-landing' }
    ]
  },
  {
    number: '03',
    title: 'L-Lawliet',
    kind: 'Philippine Law Explorer & API',
    status: 'Live',
    featured: true,
    summary: 'A web app that explains Philippine Republic Acts in plain English for ordinary Filipinos and students. Visitors browse, search and filter laws, signed-in users save, rate and add notes, and admins manage the content. Its API also supplies law data to two partner sites, JurisCard and JustGiveupATP.',
    note: 'Live and in use. Still being extended as a school project for CS Elective 1: Cloud Computing.',
    problem: 'Philippine laws are written in legal language most people cannot follow. The first version also kept all 30 laws inside the code, so updating a law meant a redeploy, user notes vanished whenever the server restarted, and one shared API key could not tell users apart.',
    solution: 'Moved everything into a cloud PostgreSQL database (8 tables), so data survives restarts and admins edit laws without touching code. Added accounts with three levels: guests preview 10 laws, users read all of them and interact, and admins manage content. Plus saved laws, 1 to 5 ratings, helpful votes, note reports, law suggestions, profiles, an admin dashboard and a dedicated phone layout.',
    role: 'Full stack, solo project: database design, API, front end, deployment, tests and documentation',
    rows: [
      { label: 'Security', text: 'Passwords are hashed and login tokens are signed and expire. Five wrong passwords lock the account for a while, and the database itself enforces who may change which rows (Row-Level Security), so a bug in the API cannot get around it.' }
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'FastAPI', 'Pydantic', 'PostgreSQL', 'Neon', 'JWT', 'Vercel', 'Swagger', 'Git'],
    images: [
      { src: 'assets/projects/lawliet-1.webp', alt: 'L-Lawliet landing page: Read the law the way you study it, with start reading and browse as a guest buttons' },
      { src: 'assets/projects/lawliet-2.webp', alt: 'L-Lawliet browse page listing Republic Acts with a search bar, category filters and a guest view notice' },
      { src: 'assets/projects/lawliet-3.webp', alt: 'L-Lawliet how it works: find it fast, read the plain version, learn from classmates, next to a search for data privacy' },
      { src: 'assets/projects/lawliet-4.webp', alt: 'L-Lawliet home page: Philippine laws in plain English, with a search bar and a statue of Lady Justice' }
    ],
    links: [
      { label: 'Live site', url: 'https://l-lawliet-three.vercel.app' },
      { label: 'API docs', url: 'https://l-lawliet-three.vercel.app/docs' },
      { label: 'GitHub', url: 'https://github.com/zleww/L-Lawliet' }
    ]
  },
  {
    number: '04',
    title: 'JurisCards',
    kind: 'Philippine Law Flashcards & Quiz App',
    status: 'Live',
    featured: false,
    summary: 'A study site with flashcards and practice quizzes for Philippine Republic Acts. Guests can try it, and signed-in users get saved progress, their own cards and quiz history.',
    note: 'Shares one database and account system with L-Lawliet. Guests can study 10 laws.',
    problem: 'There is too much law to study, which makes it hard for students to remember the details.',
    solution: 'Every Republic Act becomes a flashcard with the question on the front and the law, an example and the penalties on the back. Mark cards Mastered or For review, shuffle a new set of 20, or write your own cards. Practice quizzes use the same laws: guests get 5 questions, signed-in users pick 5 to 20 and their scores are saved. A review page shows progress by category, a daily goal and quiz history, and every law has student notes shared with L-Lawliet.',
    role: 'Solo project, school project',
    rows: [
      { label: 'Connected to L-Lawliet', text: 'JurisCards has no database of its own. It reads and writes everything through the L-Lawliet API, so a law added there becomes a new card here, and one account works on both sites. The 10-law guest limit and every save are enforced by the API and by row-level security in the database, not only by the pages.' },
      { label: 'Access levels', text: 'Guest, user and admin. Guests study 10 laws, signed-in users get every law, and admins also get a page with accounts and study activity.' }
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'Python', 'FastAPI', 'PostgreSQL', 'Neon', 'JWT', 'Vercel'],
    images: [
      { src: 'assets/projects/juriscards-1.webp', alt: 'JurisCards landing page: Know the law on exam day, not just the night before, with start studying and guest buttons' },
      { src: 'assets/projects/juriscards-2.webp', alt: 'JurisCards landing page comparing the old way of rereading notes with the JurisCards way: answer before you flip, mark what you know, quiz on the details' },
      { src: 'assets/projects/juriscards-3.webp', alt: 'JurisCards how it works: open the deck, flip and mark it, test yourself, next to a flashcard page showing a Cybercrime Prevention Act question' },
      { src: 'assets/projects/juriscards-4.webp', alt: 'JurisCards study home as a guest, showing study modes for flashcards, browse laws, my cards and practice quiz, with an overview of cards studied' }
    ],
    links: [
      { label: 'Live site', url: 'https://juris-card.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/zleww/JurisCard' }
    ]
  },
  {
    number: '05',
    title: 'JurisCards Arena',
    kind: 'Philippine Law Card Game',
    status: 'Live',
    featured: false,
    summary: 'A browser card game that teaches Philippine law. Real Republic Acts are your Hero Cards and legal problems are the monsters. You read the facts of a case, pick a party of five laws, and play the right law for each element of the case before your Juris Power runs out.',
    note: 'Live and playable. Built as the third site on the shared L-Lawliet API for CS Elective 1: Cloud Computing. It is an educational game, not legal advice.',
    problem: 'Students reading Philippine laws mostly memorize them and rarely practise applying them to a real situation. Flashcards help with recall, but they do not ask which law covers a situation, and why.',
    solution: 'A turn-based game where every case is a short incident with hidden facts and legal elements to prove. Playing the correct law proves an element and damages the threat. Playing the wrong one gets Objection sustained and costs Juris Power. There are 13 hand-written cases in 3 tiers, and each element cites the section of law that proves it. Players also get 5 action cards and two party synergies. Card stats come from the law data: power from its minimum fine and impact rating, defense from its length. Ranks go from Law Student to Justice, with a leaderboard, trial history and an admin page showing the win rate of each case.',
    role: 'Full stack, solo school project: game design, game engine, front end, API endpoints and database tables on L-Lawliet, tests and deployment',
    rows: [
      { label: 'Connected to L-Lawliet', text: 'The game has no database of its own. It reads laws and saves results through the L-Lawliet API, so one account works across L-Lawliet, JurisCards and the Arena. A law added on L-Lawliet becomes a new Hero Card on the next page load.' },
      { label: 'Security', text: 'The API, not the page, enforces the guest limits (10 laws, Tier 1 cases only). Row-level security in the database means a player can only add or clear their own results. Strict security headers, a Content-Security-Policy, and all text escaped before it goes on the page. 11 automated tests cover the game rules, including a winning playthrough of every case.' }
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'Python', 'FastAPI', 'PostgreSQL', 'Neon', 'JWT', 'Vercel'],
    images: [
      { src: 'assets/projects/arena-1.webp', alt: 'JurisCards Arena landing page: Win the case with the right law, with play free and play Tier 1 as a guest buttons' },
      { src: 'assets/projects/arena-2.webp', alt: 'JurisCards Arena: Republic Acts are your heroes and legal problems are the monsters, with a fan of law cards and four feature boxes' },
      { src: 'assets/projects/arena-3.webp', alt: 'JurisCards Arena case screen: The Bureaucratic Delay, with threat HP, essential elements to prove and a party of five hero statutes' },
      { src: 'assets/projects/arena-4.webp', alt: 'JurisCards Arena during a case, with Juris Power, the court record, a party synergy and invoke and inspect buttons on each statute card' }
    ],
    links: [
      { label: 'Live site', url: 'https://just-give-up-atp.vercel.app' },
      { label: 'API docs', url: 'https://l-lawliet-three.vercel.app/docs' },
      { label: 'GitHub', url: 'https://github.com/zleww/JustGiveupATP' }
    ]
  },
  {
    number: '06',
    title: 'ReserBa',
    kind: 'Amenity Booking & Schedule Conflict Detection System',
    status: 'Live',
    featured: true,
    summary: 'A web app for subdivision homeowners associations. Residents check amenity availability and request reservations, and HOA administrators review requests, record payments and keep the schedule free of overlaps. It supports the HOA\'s current process and does not replace it.',
    note: 'Group project for Software Engineering. Screenshots show demo data.',
    problem: 'A notebook cannot tell that two people want the same Saturday, and a group chat cannot show who approved what.',
    solution: 'ReserBa checks every request against every other one and writes down every decision. Residents sign up, upload proof of residency for an admin to verify, then get a calendar, a booking form with equipment, reservation tracking, a printable slip and a fund page. Admins get a dashboard, a requests queue, walk-in encoding, resident, amenity and equipment management, an expense ledger, reports exported to PDF and Excel, and an audit log. Guards get a page to check reference numbers and handle check-in and check-out.',
    role: 'Full stack, group project: front end, back end and database',
    rows: [
      { label: 'The team', text: 'Four people. Jenny Joy F. Latagan is the project leader and main developer, Ezekiel V. Dellosa is a developer, and Padme Gwyneth P. Bonus and Carl Laurence M. Alcedo did the design and documentation.' },
      { label: 'Booking rules in the database', text: 'The database itself enforces no overlapping reservations, buffer time, blocked dates, operating hours and equipment quantity, so no page can get around them. It comes with the Clubhouse, Basketball Court and Swimming Pool as sample amenities.' },
      { label: 'Under the hood', text: '21 SQL migrations and SQL database tests. Pages run in the Singapore region, next to the database.' }
    ],
    stack: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'FullCalendar', 'jsPDF', 'ExcelJS', 'Motion', 'Vercel', 'ESLint'],
    images: [
      { src: 'assets/projects/reserba-1.webp', alt: 'ReserBa landing page: Reserve the clubhouse without the back-and-forth, with a Try a time panel showing a clubhouse day with approved, waiting and blocked hours' },
      { src: 'assets/projects/reserba-2.webp', alt: 'ReserBa how it works: check the calendar, send a request with the fee and deposit worked out, and show your reference number slip' },
      { src: 'assets/projects/reserba-3.webp', alt: 'ReserBa resident home with the next reservation, a reference number and upcoming bookings (demo data)' },
      { src: 'assets/projects/reserba-4.webp', alt: 'ReserBa HOA administrator dashboard with requests to decide, the guard on duty and reservations approved for today (demo data)' }
    ],
    links: [
      { label: 'Live site', url: 'https://reserba-booking.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/jnk-nini/ReserBa' }
    ]
  },
  {
    number: '07',
    title: 'RNT Fitness',
    kind: 'Gym & Coaching Management App',
    status: 'Live prototype',
    featured: false,
    summary: 'A web app where a visitor applies to join a gym, the owner approves them, and members then log workouts, food and weekly check-ins. Coaches review their clients and message them, and the owner runs marketing and reports.',
    note: 'Proof of concept on a free host, so the first load can be slow. Nobody real uses it yet, all the data is made up, and billing is sandbox only. Screenshots show demo data.',
    problem: 'Joining a gym, training, nutrition, coach messages and owner admin usually live in separate tools.',
    solution: 'One app with three signed-in roles (member, coach, owner) plus guest. A guest applies, the owner approves or rejects, and the member is activated. Members log workouts with sets, send a weekly check-in with an optional photo, keep a food diary, take courses, use an opt-in community feed and chat one-to-one with their coach. Coaches get a client list, check-in review and replies, tasks, program templates, and broadcasts that preview who will receive them. The owner gets marketing campaigns, promo codes, automations, finance, staff roles and reports.',
    role: 'Full stack, solo project: front end, back end, database, security, tests and deployment',
    rows: [
      { label: 'Security and privacy', text: 'Role-based access, authenticator-app two-step sign-in with recovery codes, sign out of all devices, data export and a deletion request. Members choose whether their coach can see their food diary.' },
      { label: 'Under the hood', text: '164 unit tests and 5 end-to-end tests, 19 database migrations, and CI that runs type checks, tests, the build and the end-to-end tests. The code is in a private repository.' }
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'SQLite', 'GSAP', 'Vitest', 'Playwright', 'GitHub Actions', 'Render'],
    images: [
      { src: 'assets/projects/rntfitness-1.webp', alt: 'RNTFitness landing page: coaching that makes progress clear, with apply for coaching and demo sign-in buttons next to a sample phone screen' },
      { src: 'assets/projects/rntfitness-2.webp', alt: 'RNTFitness owner home with active members, applications waiting and check-ins this week (demo data)' },
      { src: 'assets/projects/rntfitness-3.webp', alt: 'RNTFitness owner reports with counts across the business and a check-ins per week chart (demo data)' },
      { src: 'assets/projects/rntfitness-4.webp', alt: 'RNTFitness member nutrition page with daily totals, a log food form and a switch to share with the coach (demo data)' }
    ],
    links: [
      { label: 'Live site', url: 'https://rnt-fitness-demo.onrender.com' }
    ]
  },
  {
    number: '08',
    title: 'CDCare',
    kind: 'Healthcare Worker Recruitment & Credential Verification Platform',
    status: 'Live prototype',
    featured: false,
    summary: 'A platform for Filipino nurses, caregivers and students heading abroad. Workers sign up, fill in their profile and passport details, and upload their credentials for a destination country. An ops team reviews each document and approves or rejects it, and employers looking for staff are the third side.',
    note: 'Deployed and working, but no real users yet. Every account is demo data, and screenshots show it.',
    problem: 'Checking a worker\'s documents for a job abroad usually means scattered files and a lot of back and forth. Passports and licences get passed around with no access control and no record of who saw them or why something was rejected.',
    solution: 'Workers get a private vault with versioned uploads, checked against the list of documents their destination asks for, and a consent step before any of their data is used. The ops console has intake and credential queues, reviewer assignment, and approve or reject with the reason the worker sees kept apart from internal notes. After a rejection a worker can ask for reconsideration. An admin area covers staff, file-access grants and reconsiderations.',
    role: 'Solo project: product scope, product and legal decisions, reviewing every change, and deployment on Vercel and Supabase',
    rows: [
      { label: 'Requirements as data', text: 'The document list is stored in the database, one set per profession and country: 18 sets (3 professions across 6 countries). Four portals: worker, employer, ops reviewer and ops admin.' },
      { label: 'Security and privacy', text: 'A role check on every API call, row-level security, short-lived signed file links and an audit log of every file opened. A virus-scan hook is in the code but switched off for the demo. Password reset by email. The privacy notice, Terms and retention rules are drafts.' },
      { label: 'Under the hood', text: '26 database tables across 15 migrations, 22 pages and 38 API routes. 176 unit tests, plus integration tests and database tests (pgTAP). API contracts are written as markdown files in the docs folder, so there are no Swagger docs.' }
    ],
    stack: ['TypeScript', 'SQL', 'Next.js', 'React', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Zod', 'GSAP', 'Vitest', 'pgTAP', 'ESLint', 'Vercel'],
    images: [
      { src: 'assets/projects/cdcare-1.webp', alt: 'CDCare landing page: get your documents checked once and work abroad with confidence, next to an example vault for a nurse going to Germany with all four documents checked' },
      { src: 'assets/projects/cdcare-2.webp', alt: 'CDCare worker dashboard with 1 of 4 required documents verified, the passport needing a new file, and a checklist of documents for Germany (demo data)' },
      { src: 'assets/projects/cdcare-3.webp', alt: 'CDCare upload step: required documents for Germany with checked, needs a new file, under review and missing statuses (demo data)' },
      { src: 'assets/projects/cdcare-4.webp', alt: 'CDCare ops review of one applicant: a passport with a resubmission requested, the decision history and the list of documents (demo data)' }
    ],
    links: [
      { label: 'Live site', url: 'https://cd-care-ten.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/zleww/CD-Care' }
    ]
  },
  {
    number: '09',
    title: 'Printly',
    kind: 'Print Shop Ordering & Print Queue System',
    status: 'Live prototype',
    featured: false,
    summary: 'A web app for small print shops. Customers upload PDFs, photos or artwork from their phone, the server prices the order and builds the print PDF, and staff approve it. A print agent on the shop PC then sends it to the printer, and the owner manages prices, staff and printers.',
    note: 'Deployed and working, but no real shop uses it yet, and I have not confirmed an order printing on a shop printer. Screenshots show demo data.',
    problem: 'Small print shops take orders and files over chat and check everything by hand.',
    solution: 'Customers order documents, photo sheets, T-shirts, mugs, business cards and ID photos, and see a preview of the exact print PDF. The server sets every price and checks every file, so a phone cannot change a price. Staff approve or reject orders, and a customer can send new files for a rejected one. Approved jobs go to a print queue, and a Windows print agent sends the PDF to the printer through SumatraPDF. Staff confirm that the paper came out. Jobs are routed to agents by service and paper size. The owner gets a dashboard with a line chart, prices, team and printer management. Pickup and payment are marked by hand.',
    role: 'Full stack project: design, database, front end, back end, security, tests and deployment',
    rows: [
      { label: 'Many shops, one system', text: 'Each shop is its own tenant, and row-level security in the database keeps one shop\'s data away from another. Four roles: guest, customer, staff and owner. Checkout and approval ignore a double tap, so nothing prints twice.' },
      { label: 'Under the hood', text: '13 database tables and 18 SQL migrations. 63 unit tests, 12 Python tests for the agent, 191 end-to-end tests and 128 SQL checks. The code is in a private repository.' }
    ],
    stack: ['TypeScript', 'SQL', 'Python', 'React', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'pdf-lib', 'Zod', 'GSAP', 'Vitest', 'Playwright', 'pytest', 'Vercel'],
    images: [
      { src: 'assets/projects/printly-1.webp', alt: 'Printly customer home page: your ideas, printed to life, with order now and explore services buttons and cards for documents, T-shirts, ID photos and mugs' },
      { src: 'assets/projects/printly-2.webp', alt: 'Printly owner dashboard with total orders, verified revenue, orders in production, a seven-day orders chart and recent orders (demo data)' },
      { src: 'assets/projects/printly-3.webp', alt: 'Printly production page listing approved orders with It printed and It did not print buttons (demo data)' },
      { src: 'assets/projects/printly-4.webp', alt: 'Printly staff dashboard with total orders, pending review, in production and ready for pickup, and a list of recent orders (demo data)' }
    ],
    links: [
      { label: 'Live site', url: 'https://cm-press.vercel.app' },
      { label: 'Staff and owner console', url: 'https://cm-press-console.vercel.app' },
      { label: 'Marketing page', url: 'https://printshop-landing.vercel.app' }
    ]
  }

  // TODO: add the others
  // copy a block above to add the next project
];
