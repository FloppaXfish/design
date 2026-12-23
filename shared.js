// Shared data layer for Developer–Client Marketplace (All 12 Modules)
const MP_DEFAULTS = {
    portfolios: [
        { id: 1, title: 'School Requirements Tracker', dev: 'FloppaXfish Team', type: 'Team', category: 'Web App', stack: 'PHP, MySQL, JS', tags: 'tracking, admin, school', available: true, testimonial: 'Organized our entire submission flow.', nda: 'Confirmed', status: 'Pending', views: 1240, clicks: 84, demo: 'https://nfshsregister.great-site.net', desc: 'Student requirements submission and tracking system with admin review panel.' },
        { id: 2, title: 'Coffee Kiosk Ordering UI', dev: 'Mark Shane Cruzado', type: 'Individual', category: 'Frontend UI', stack: 'HTML, Tailwind, JS', tags: 'kiosk, pos, ui', available: true, testimonial: 'Fast, clean ordering flow.', nda: 'Confirmed', status: 'Approved', views: 980, clicks: 63, demo: 'https://github.com/FloppaXfish', desc: 'Self-ordering touchscreen kiosk interface with dine-in/take-out and cart flow.' },
        { id: 3, title: 'Inventory & POS Web App', dev: 'NorthDev Agency', type: 'Company', category: 'Enterprise', stack: 'React, Node, PostgreSQL', tags: 'inventory, pos, retail', available: false, testimonial: '', nda: 'Missing', status: 'Pending', views: 410, clicks: 29, demo: 'https://example.com', desc: 'Retail inventory management system awaiting NDA confirmation.' },
        { id: 4, title: 'Clinic Appointment Portal', dev: 'Ana Reyes', type: 'Individual', category: 'Web App', stack: 'Laravel, Vue, MySQL', tags: 'booking, clinic, calendar', available: true, testimonial: 'Cut our manual scheduling in half.', nda: 'Confirmed', status: 'Approved', views: 1650, clicks: 112, demo: 'https://example.com', desc: 'Patient booking calendar and SMS reminder prototype.' },
    ],
    briefs: [
        { id: 1, title: 'Need Web Booking System for Dental Clinic', category: 'Web App', stackTags: 'Laravel, Vue, booking, clinic', client: 'SmileCare PH', status: 'Open', pitches: [
            { dev: 'Ana Reyes', note: 'Built a similar clinic portal with Laravel + Vue. Available immediately.' },
            { dev: 'FloppaXfish Team', note: 'Can deliver a clean responsive booking dashboard in 3 weeks.' },
        ]},
        { id: 2, title: 'Custom Portfolio Website for Architecture Studio', category: 'Frontend UI', stackTags: 'HTML, Tailwind, JS, UI', client: 'Atelier North', status: 'Open', pitches: [
            { dev: 'Mark Shane Cruzado', note: 'Clean pastel/minimal UI with fast static hosting.' },
        ]},
        { id: 3, title: 'Barangay Document Request Portal', category: 'Web App', stackTags: 'PHP, MySQL, tracking', client: 'Local LGU Office', status: 'Closed', pitches: [] },
    ],
    engagements: [
        { id: 1, project: 'School Requirements Tracker', client: 'NFSHS Admin', dev: 'FloppaXfish Team', clientConfirmed: true, devConfirmed: true, stage: 'Completed' },
        { id: 2, project: 'Dental Clinic Booking', client: 'SmileCare PH', dev: 'Ana Reyes', clientConfirmed: false, devConfirmed: false, stage: 'In Progress' },
        { id: 3, project: 'Studio Portfolio Site', client: 'Atelier North', dev: 'Mark Shane Cruzado', clientConfirmed: false, devConfirmed: false, stage: 'Inquiry' },
    ],
    reviews: [
        { id: 1, project: 'School Requirements Tracker', target: 'FloppaXfish Team', author: 'NFSHS Admin', rating: 5, text: 'Fast turnaround and very clean dashboard UI.', status: 'Visible' },
    ],
    reports: [
        { id: 1, target: 'Portfolio: Inventory & POS Web App', reason: 'Missing NDA/rights confirmation', reporter: 'Auto-Flag', status: 'Open', note: '' },
        { id: 2, target: 'User: dev_clone99@example.com', reason: 'Copied screenshots from another developer', reporter: 'Ana Reyes', status: 'Open', note: '' },
    ],
    users: [
        { id: 1, name: 'Mark Shane Cruzado', email: 'admin@placeholder.ph', role: 'Admin', status: 'Active' },
        { id: 2, name: 'Ana Reyes', email: 'ana.dev@placeholder.ph', role: 'Developer', status: 'Active' },
        { id: 3, name: 'SmileCare PH', email: 'contact@smilecare.ph', role: 'Client', status: 'Active' },
        { id: 4, name: 'NorthDev Agency', email: 'team@northdev.ph', role: 'Developer', status: 'Active' },
        { id: 5, name: 'Atelier North', email: 'hello@ateliernorth.ph', role: 'Client', status: 'Active' },
    ],
    favorites: [2, 4],
    notifications: [
        { id: 1, text: 'Ana Reyes pitched on "Need Web Booking System for Dental Clinic"', time: '5m ago', read: false },
        { id: 2, text: 'Your portfolio "Coffee Kiosk Ordering UI" was Approved', time: '1h ago', read: false },
    ],
    audit: [
        { text: 'Marketplace initialized from project-proposal (1)', time: 'Just now' },
        { text: 'Auto-flagged Inventory & POS Web App (Missing NDA)', time: '12 mins ago' },
    ],
    settings: [
        { label: 'Require NDA / Rights Confirmation on Posting', on: true },
        { label: 'Allow Email, Facebook & GitHub Login', on: true },
        { label: 'Require Both Sides to Confirm Completion for Reviews', on: true },
        { label: 'Enable English & Filipino (plus ES/JA Preview)', on: true },
        { label: 'Enable AI-Assisted Matching (Phase 3)', on: true },
    ],
    profile: {
        name: 'Mark Shane Cruzado',
        type: 'Individual',
        bio: 'Frontend Developer • HTML, Tailwind, JS',
        showEmail: true,
        showGithub: true,
        available: true
    }
};

function mpLoad(key, fallback) {
    try {
        const raw = localStorage.getItem('mp_' + key);
        return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch { return JSON.parse(JSON.stringify(fallback)); }
}
function mpSave(key, value) { localStorage.setItem('mp_' + key, JSON.stringify(value)); }
function mpLog(text) {
    const log = mpLoad('audit', MP_DEFAULTS.audit);
    log.unshift({ text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
    if (log.length > 50) log.pop();
    mpSave('audit', log);
}
function mpMatchScore(portfolio, plainText) {
    const textA = `${portfolio.title} ${portfolio.stack} ${portfolio.tags} ${portfolio.category} ${portfolio.desc}`.toLowerCase();
    const keywords = (plainText || '').toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length >= 2);
    if (!keywords.length) return 50;
    const hits = keywords.filter(k => textA.includes(k)).length;
    return Math.min(98, Math.max(35, Math.round((hits / keywords.length) * 100) + 32));
}
