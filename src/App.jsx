import { useState, useEffect, useRef } from 'react';

// ─────────────────────────────────────────────────────────────
//  SHARED DATA
// ─────────────────────────────────────────────────────────────
const REGIONS_LIST = [
  {
    id: 'toronto',
    name: 'Toronto & GTA',
    cities: ['Toronto', 'Mississauga', 'Brampton', 'Markham', 'Vaughan'],
    color: '#C8A97E',
  },
  {
    id: 'ottawa',
    name: 'Ottawa Valley',
    cities: ['Ottawa', 'Kanata', 'Orleans', 'Nepean', 'Gatineau'],
    color: '#A8B99C',
  },
  {
    id: 'hamilton',
    name: 'Hamilton & Niagara',
    cities: [
      'Hamilton',
      'Burlington',
      'St. Catharines',
      'Niagara Falls',
      'Grimsby',
    ],
    color: '#B8A8C8',
  },
  {
    id: 'london',
    name: 'London & Southwest',
    cities: ['London', 'Windsor', 'Sarnia', 'Chatham', 'Woodstock'],
    color: '#C4B49A',
  },
  {
    id: 'kitchener',
    name: 'Waterloo Region',
    cities: ['Kitchener', 'Waterloo', 'Cambridge', 'Guelph', 'Stratford'],
    color: '#9ABAC4',
  },
  {
    id: 'barrie',
    name: 'Simcoe & Cottage Country',
    cities: ['Barrie', 'Orillia', 'Collingwood', 'Midland', 'Huntsville'],
    color: '#C4A09A',
  },
  {
    id: 'kingston',
    name: 'Kingston & 1000 Islands',
    cities: ['Kingston', 'Belleville', 'Trenton', 'Napanee', 'Picton'],
    color: '#A0B4A0',
  },
  {
    id: 'sudbury',
    name: 'Northern Ontario',
    cities: [
      'Sudbury',
      'Thunder Bay',
      'Sault Ste. Marie',
      'North Bay',
      'Timmins',
    ],
    color: '#B0B8C8',
  },
];
const REGION_NAMES = REGIONS_LIST.map((r) => r.name);

const SPECIALTIES_LIST = [
  'All',
  'Newborn',
  'Baby & Toddler',
  'Family',
  'Maternity',
  'Wedding',
  'Engagement',
  'Corporate',
  'Real Estate',
  'Events',
  'Pets',
];
const SPECIALTIES_ALL = [
  'Newborn',
  'Baby & Toddler',
  'Maternity',
  'Family',
  'Wedding',
  'Engagement',
  'Corporate / Headshots',
  'Real Estate',
  'Events',
  'Pets',
];
const SESSION_STYLES = [
  'Studio',
  'In-Home',
  'Outdoor',
  'Documentary / Lifestyle',
  'Fine Art',
  'Drone Certified',
];

const PHOTOGRAPHERS = [
  {
    id: 1,
    name: 'Isabelle Fortier',
    region: 'toronto',
    city: 'Toronto',
    specialty: ['Newborn', 'Baby & Toddler', 'Maternity'],
    bio: "Award-winning newborn photographer with 12 years of experience capturing life's tiniest moments. My studio is a warm, safe space designed for newborns and their families.",
    rate: 350,
    depositRate: 150,
    rating: 4.9,
    reviews: 124,
    avatar: 'IF',
    accentColor: '#C8A97E',
    tags: ['Studio', 'Natural Light', 'In-Home'],
    portfolio: [
      'Soft wrap newborn',
      'Sibling sessions',
      'Milestone sets',
      'Family lifestyle',
    ],
    availability: [
      '2026-05-03',
      '2026-05-07',
      '2026-05-10',
      '2026-05-14',
      '2026-05-17',
    ],
    booked: 89,
  },
  {
    id: 2,
    name: 'Marcus Osei',
    region: 'toronto',
    city: 'Mississauga',
    specialty: ['Family', 'Wedding', 'Engagement'],
    bio: 'Documentary-style photographer who tells the story of your family. No stiff poses — just authentic moments that last forever.',
    rate: 425,
    depositRate: 175,
    rating: 4.8,
    reviews: 98,
    avatar: 'MO',
    accentColor: '#9ABAC4',
    tags: ['Outdoor', 'Documentary', 'Golden Hour'],
    portfolio: [
      'Family outdoors',
      'Wedding day',
      'Engagement sessions',
      'Children portraits',
    ],
    availability: ['2026-05-02', '2026-05-09', '2026-05-16', '2026-05-23'],
    booked: 76,
  },
  {
    id: 3,
    name: 'Priya Sharma',
    region: 'ottawa',
    city: 'Ottawa',
    specialty: ['Newborn', 'Maternity', 'Baby & Toddler'],
    bio: "Certified Professional Photographer specializing in the first year of life. Maternity to baby's first birthday — I'll be there every step of the way.",
    rate: 295,
    depositRate: 125,
    rating: 5.0,
    reviews: 67,
    avatar: 'PS',
    accentColor: '#B8A8C8',
    tags: ['Studio', 'In-Home', 'Milestone Packages'],
    portfolio: [
      'Maternity glow',
      'Hospital fresh 48',
      'Sitter sessions',
      'Cake smash',
    ],
    availability: [
      '2026-05-04',
      '2026-05-06',
      '2026-05-11',
      '2026-05-18',
      '2026-05-25',
    ],
    booked: 54,
  },
  {
    id: 4,
    name: 'Lena Kowalski',
    region: 'hamilton',
    city: 'Hamilton',
    specialty: ['Family', 'Baby & Toddler', 'Pets'],
    bio: 'Lifestyle photographer capturing the chaos and beauty of everyday family life in the Hamilton area. Furry family members always welcome.',
    rate: 280,
    depositRate: 110,
    rating: 4.7,
    reviews: 45,
    avatar: 'LK',
    accentColor: '#A8B99C',
    tags: ['Lifestyle', 'Pets Welcome', 'Outdoor'],
    portfolio: [
      'Family at home',
      'Backyard sessions',
      'Pets & kids',
      'Seasonal portraits',
    ],
    availability: ['2026-05-05', '2026-05-08', '2026-05-12', '2026-05-19'],
    booked: 41,
  },
  {
    id: 5,
    name: 'Théo Bergeron',
    region: 'kitchener',
    city: 'Waterloo',
    specialty: ['Corporate', 'Events', 'Real Estate'],
    bio: 'Commercial and corporate photographer based in the tech hub of Waterloo. Headshots, events, architectural — precision and professionalism every time.',
    rate: 500,
    depositRate: 200,
    rating: 4.9,
    reviews: 83,
    avatar: 'TB',
    accentColor: '#C4B49A',
    tags: ['Commercial', 'Studio', 'Drone Certified'],
    portfolio: [
      'Executive headshots',
      'Office events',
      'Architecture',
      'Product shots',
    ],
    availability: [
      '2026-05-01',
      '2026-05-06',
      '2026-05-13',
      '2026-05-20',
      '2026-05-27',
    ],
    booked: 67,
  },
  {
    id: 6,
    name: 'Anika Johansson',
    region: 'barrie',
    city: 'Collingwood',
    specialty: ['Wedding', 'Engagement', 'Maternity'],
    bio: "Fine art wedding photographer based in the Blue Mountains. Your love story deserves to be told beautifully against the backdrop of Ontario's most stunning landscapes.",
    rate: 3200,
    depositRate: 800,
    rating: 5.0,
    reviews: 39,
    avatar: 'AJ',
    accentColor: '#C4A09A',
    tags: ['Fine Art', 'Film-Inspired', 'Destination'],
    portfolio: [
      'Blue Mountain weddings',
      'Vineyard shoots',
      'Winter sessions',
      'Elopements',
    ],
    availability: ['2026-06-05', '2026-06-12', '2026-06-19', '2026-07-03'],
    booked: 28,
  },
  {
    id: 7,
    name: 'Darnell Wright',
    region: 'london',
    city: 'London',
    specialty: ['Family', 'Newborn', 'Baby & Toddler'],
    bio: 'Warm, relaxed studio sessions for families in the London area. I make kids comfortable so their genuine personalities shine through.',
    rate: 265,
    depositRate: 100,
    rating: 4.8,
    reviews: 52,
    avatar: 'DW',
    accentColor: '#A0B4A0',
    tags: ['Studio', 'Child-Friendly', 'Same-Week Availability'],
    portfolio: [
      'Newborn wraps',
      '6-month milestone',
      'Toddler sessions',
      'Extended family',
    ],
    availability: [
      '2026-05-02',
      '2026-05-04',
      '2026-05-07',
      '2026-05-11',
      '2026-05-14',
    ],
    booked: 44,
  },
  {
    id: 8,
    name: 'Nina Castellano',
    region: 'kingston',
    city: 'Kingston',
    specialty: ['Wedding', 'Engagement', 'Family'],
    bio: 'Romantic, timeless photography along the St. Lawrence and in the 1000 Islands. I specialize in intimate weddings and couples who want something a little different.',
    rate: 2400,
    depositRate: 600,
    rating: 4.9,
    reviews: 31,
    avatar: 'NC',
    accentColor: '#9ABAC4',
    tags: ['Romantic', 'Water & Islands', 'Elopements'],
    portfolio: [
      'Waterfront weddings',
      'Island sessions',
      'Fall foliage',
      'Intimate ceremonies',
    ],
    availability: ['2026-05-30', '2026-06-06', '2026-06-20', '2026-07-11'],
    booked: 22,
  },
];

const MOCK_BOOKINGS = [
  {
    id: 'LUM-A8X2K1',
    client: 'Jennifer Walsh',
    session: 'Newborn',
    date: '2026-05-08',
    city: 'Toronto',
    deposit: 150,
    status: 'pending',
    email: 'jwalsh@email.com',
    phone: '+1 (416) 555-0123',
    notes:
      'First baby — very excited! Hoping for soft, dreamy wraps in cream and white tones.',
    submitted: '2026-04-19',
  },
  {
    id: 'LUM-B3Z9P4',
    client: 'Marcus & Diane Lee',
    session: 'Family',
    date: '2026-05-17',
    city: 'Mississauga',
    deposit: 175,
    status: 'confirmed',
    email: 'mlee@gmail.com',
    phone: '+1 (905) 555-4567',
    notes:
      'Family of 4 including a 3-year-old and 7-year-old. Prefer outdoor golden hour if weather permits.',
    submitted: '2026-04-15',
  },
  {
    id: 'LUM-C7W1M8',
    client: 'Aisha Patel',
    session: 'Maternity',
    date: '2026-05-22',
    city: 'North York',
    deposit: 150,
    status: 'pending',
    email: 'aisha.p@outlook.com',
    phone: '+1 (647) 555-9012',
    notes:
      '32 weeks along. Looking for elegant, flowy style. Has her own wardrobe ready.',
    submitted: '2026-04-20',
  },
  {
    id: 'LUM-D4R6N2',
    client: 'Tom Greenfield',
    session: 'Corporate / Headshots',
    date: '2026-06-03',
    city: 'Downtown Toronto',
    deposit: 200,
    status: 'confirmed',
    email: 'tgreenfield@corp.ca',
    phone: '+1 (416) 555-3456',
    notes:
      'Need 3 headshots for LinkedIn and website. Prefer clean white or light grey background.',
    submitted: '2026-04-10',
  },
  {
    id: 'LUM-E9S5T7',
    client: 'Yuki Tanaka',
    session: 'Baby & Toddler',
    date: '2026-05-30',
    city: 'Etobicoke',
    deposit: 150,
    status: 'declined',
    email: 'yukitanaka@email.com',
    phone: '+1 (416) 555-7890',
    notes:
      '6-month sitter session for our daughter Hana. Love the milestone-style with wooden props.',
    submitted: '2026-04-12',
  },
  {
    id: 'LUM-F2H8Q3',
    client: 'Sarah & David Okafor',
    session: 'Engagement',
    date: '2026-06-14',
    city: 'Scarborough Bluffs',
    deposit: 175,
    status: 'pending',
    email: 'saokafor@gmail.com',
    phone: '+1 (647) 555-2345',
    notes:
      'Would love to shoot at Scarborough Bluffs at sunset. Casual, romantic vibe.',
    submitted: '2026-04-21',
  },
];

const SESSION_TYPES = [
  {
    id: 'newborn',
    label: 'Newborn (0–2 wks)',
    duration: '2–3 hrs',
    icon: '🍼',
  },
  { id: 'baby', label: 'Baby Milestone', duration: '1 hr', icon: '👶' },
  { id: 'family', label: 'Family Session', duration: '1.5 hrs', icon: '👨‍👩‍👧' },
  { id: 'maternity', label: 'Maternity', duration: '1 hr', icon: '🤰' },
  { id: 'wedding', label: 'Wedding', duration: 'Full Day', icon: '💍' },
  { id: 'engagement', label: 'Engagement', duration: '1 hr', icon: '💑' },
  {
    id: 'corporate',
    label: 'Corporate / Headshots',
    duration: '30–60 min',
    icon: '💼',
  },
  { id: 'other', label: 'Other / Custom', duration: 'Custom', icon: '📷' },
];

// ─────────────────────────────────────────────────────────────
//  GLOBAL STYLES
// ─────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=JetBrains+Mono:wght@400;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{background:#0E0E0E;font-family:'Cormorant Garamond',Georgia,serif;color:#F0EDE6;}
::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-track{background:#0E0E0E;}::-webkit-scrollbar-thumb{background:rgba(200,169,126,0.3);border-radius:3px;}
input,textarea,select{font-family:'Cormorant Garamond',serif;}
input:focus,textarea:focus,select:focus{outline:2px solid rgba(200,169,126,0.4)!important;outline-offset:0;}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes shimmer{0%{background-position:-200% 0;}100%{background-position:200% 0;}}
.fade-up{animation:fadeUp 0.5s ease forwards;}
.hero-text{animation:fadeUp 0.9s ease forwards;}
.hero-sub{animation:fadeUp 0.9s ease 0.2s both;}
.hero-btns{animation:fadeUp 0.9s ease 0.4s both;}
.card-hover{transition:transform 0.3s ease,box-shadow 0.3s ease;}
.card-hover:hover{transform:translateY(-4px);box-shadow:0 20px 60px rgba(0,0,0,0.6)!important;}
.btn-hover{transition:all 0.2s ease!important;}
.btn-hover:hover{background:#D9BA8F!important;transform:translateY(-1px);}
.region-card:hover{border-color:rgba(200,169,126,0.6)!important;background:rgba(200,169,126,0.08)!important;}
.spec-tag:hover{background:rgba(200,169,126,0.25)!important;}
.date-pill:hover{background:rgba(200,169,126,0.3)!important;border-color:#C8A97E!important;}
.session-card:hover{border-color:#C8A97E!important;background:rgba(200,169,126,0.08)!important;}
.tag-pill:hover,.tag-pill.selected{background:rgba(200,169,126,0.2)!important;border-color:#C8A97E!important;color:#C8A97E!important;}
.nav-item-dash:hover{background:rgba(200,169,126,0.06)!important;color:#C8A97E!important;}
.nav-item-dash.active{background:rgba(200,169,126,0.1)!important;color:#C8A97E!important;border-left:2px solid #C8A97E!important;}
.booking-row:hover{background:rgba(255,255,255,0.03)!important;}
.step-tab.active{border-bottom:2px solid #C8A97E!important;color:#C8A97E!important;}
.primary-btn:hover{background:#D9BA8F!important;transform:translateY(-1px);}
.ghost-btn:hover{background:rgba(200,169,126,0.08)!important;color:#C8A97E!important;}
.stat-card{transition:transform 0.2s;}
.stat-card:hover{transform:translateY(-2px);}
.portal-link:hover{color:#C8A97E!important;opacity:1!important;}
`;

// ─────────────────────────────────────────────────────────────
//  SHARED UI ATOMS
// ─────────────────────────────────────────────────────────────
const gold = '#C8A97E';
const bdim = 'rgba(200,169,126,0.15)';
const textDim = 'rgba(240,237,230,0.6)';
const textFaint = 'rgba(240,237,230,0.35)';

const Inp = ({ label, ...p }) => (
  <div style={{ marginBottom: '1.25rem' }}>
    {label && (
      <label
        style={{
          display: 'block',
          fontSize: '0.7rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: textFaint,
          marginBottom: '0.4rem',
        }}
      >
        {label}
      </label>
    )}
    <input
      {...p}
      style={{
        width: '100%',
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid ${bdim}`,
        borderRadius: '3px',
        padding: '0.7rem 1rem',
        color: '#F0EDE6',
        fontSize: '0.95rem',
        outline: 'none',
        ...(p.style || {}),
      }}
    />
  </div>
);
const Tarea = ({ label, ...p }) => (
  <div style={{ marginBottom: '1.25rem' }}>
    {label && (
      <label
        style={{
          display: 'block',
          fontSize: '0.7rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: textFaint,
          marginBottom: '0.4rem',
        }}
      >
        {label}
      </label>
    )}
    <textarea
      {...p}
      style={{
        width: '100%',
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid ${bdim}`,
        borderRadius: '3px',
        padding: '0.7rem 1rem',
        color: '#F0EDE6',
        fontSize: '0.95rem',
        outline: 'none',
        resize: 'vertical',
        ...(p.style || {}),
      }}
    />
  </div>
);
const Sel = ({ label, children, ...p }) => (
  <div style={{ marginBottom: '1.25rem' }}>
    {label && (
      <label
        style={{
          display: 'block',
          fontSize: '0.7rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: textFaint,
          marginBottom: '0.4rem',
        }}
      >
        {label}
      </label>
    )}
    <select
      {...p}
      style={{
        width: '100%',
        background: '#1a1a1a',
        border: `1px solid ${bdim}`,
        borderRadius: '3px',
        padding: '0.7rem 1rem',
        color: '#F0EDE6',
        fontSize: '0.95rem',
        outline: 'none',
        ...(p.style || {}),
      }}
    >
      {children}
    </select>
  </div>
);
const PBtn = ({ children, style, ...p }) => (
  <button
    className="primary-btn btn-hover"
    {...p}
    style={{
      background: gold,
      color: '#0E0E0E',
      border: 'none',
      padding: '0.8rem 2rem',
      fontFamily: "'Cormorant Garamond',serif",
      fontSize: '0.95rem',
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      cursor: 'pointer',
      borderRadius: '3px',
      transition: 'all 0.2s',
      ...style,
    }}
  >
    {children}
  </button>
);
const GBtn = ({ children, style, ...p }) => (
  <button
    className="ghost-btn"
    {...p}
    style={{
      background: 'transparent',
      color: textDim,
      border: `1px solid ${bdim}`,
      padding: '0.8rem 2rem',
      fontFamily: "'Cormorant Garamond',serif",
      fontSize: '0.95rem',
      cursor: 'pointer',
      borderRadius: '3px',
      transition: 'all 0.2s',
      ...style,
    }}
  >
    {children}
  </button>
);
const StatusBadge = ({ status }) => {
  const m = {
    pending: ['#C8B87E', 'rgba(200,184,126,0.12)'],
    confirmed: ['#7EC8A0', 'rgba(126,200,160,0.12)'],
    declined: ['#C87E7E', 'rgba(200,126,126,0.12)'],
  };
  const [c, bg] = m[status] || [textFaint, 'transparent'];
  return (
    <span
      style={{
        background: bg,
        color: c,
        border: `1px solid ${c}40`,
        padding: '0.2rem 0.7rem',
        borderRadius: '20px',
        fontSize: '0.72rem',
        letterSpacing: '0.08em',
        textTransform: 'capitalize',
      }}
    >
      {status}
    </span>
  );
};

// ─────────────────────────────────────────────────────────────
//  ROOT — decides which "site" to show
// ─────────────────────────────────────────────────────────────
export default function Root() {
  // "customer" | "portal-landing" | "portal-signup" | "portal-dashboard"
  const [site, setSite] = useState('customer');
  const [portalPhotographer, setPortalPhotographer] = useState(null);

  const goPortal = () => setSite('portal-landing');
  const goCustomer = () => setSite('customer');
  const goSignup = () => setSite('portal-signup');
  const goLogin = (p) => {
    setPortalPhotographer(p);
    setSite('portal-dashboard');
  };
  const goLogout = () => {
    setPortalPhotographer(null);
    setSite('portal-landing');
  };

  return (
    <div
      style={{ minHeight: '100vh', background: '#0E0E0E', color: '#F0EDE6' }}
    >
      <style>{GLOBAL_CSS}</style>
      {site === 'customer' && <CustomerSite onGoPortal={goPortal} />}
      {site === 'portal-landing' && (
        <PortalLanding
          onSignup={goSignup}
          onLogin={goLogin}
          onBack={goCustomer}
        />
      )}
      {site === 'portal-signup' && (
        <PortalSignup
          onComplete={goLogin}
          onBack={() => setSite('portal-landing')}
        />
      )}
      {site === 'portal-dashboard' && portalPhotographer && (
        <PortalDashboard
          photographer={portalPhotographer}
          setPhotographer={setPortalPhotographer}
          onLogout={goLogout}
        />
      )}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  CUSTOMER SITE
// ═════════════════════════════════════════════════════════════
function CustomerSite({ onGoPortal }) {
  const [view, setView] = useState('home');
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedSpecialty, setSelectedSpec] = useState('All');
  const [selectedPhotog, setSelectedPhotog] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [booking, setBooking] = useState({
    sessionType: null,
    date: null,
    city: '',
    notes: '',
    name: '',
    email: '',
    phone: '',
  });
  const [paymentDone, setPaymentDone] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = PHOTOGRAPHERS.filter((p) => {
    const rOk = !selectedRegion || p.region === selectedRegion;
    const sOk =
      selectedSpecialty === 'All' || p.specialty.includes(selectedSpecialty);
    const qOk =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase());
    return rOk && sOk && qOk;
  });

  const openPhotog = (p) => {
    setSelectedPhotog(p);
    setView('profile');
    setBookingStep(1);
    setBooking({
      sessionType: null,
      date: null,
      city: p.city,
      notes: '',
      name: '',
      email: '',
      phone: '',
    });
    setPaymentDone(false);
    window.scrollTo(0, 0);
  };

  return (
    <>
      {/* NAV */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: 'rgba(14,14,14,0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: `1px solid rgba(200,169,126,0.15)`,
          padding: '0 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '1.4rem',
            fontWeight: 700,
            color: gold,
            cursor: 'pointer',
            letterSpacing: '0.05em',
          }}
          onClick={() => setView('home')}
        >
          LUMINA
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <button
            style={{
              background: 'none',
              border: 'none',
              color: gold,
              cursor: 'pointer',
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: '0.95rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              opacity: 0.85,
            }}
            onClick={() => {
              setSelectedRegion(null);
              setView('browse');
            }}
          >
            Find Photographers
          </button>
          <button
            style={{
              background: 'none',
              border: 'none',
              color: gold,
              cursor: 'pointer',
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: '0.95rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              opacity: 0.85,
            }}
            onClick={() => setView('how')}
          >
            How It Works
          </button>
          {/* ← THE LINK THAT GOES TO THE PORTAL */}
          <button
            className="portal-link"
            onClick={onGoPortal}
            style={{
              background: 'none',
              border: `1px solid rgba(200,169,126,0.3)`,
              color: gold,
              cursor: 'pointer',
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: '0.85rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '0.4rem 1rem',
              borderRadius: '2px',
              opacity: 0.85,
              transition: 'all 0.2s',
            }}
          >
            Photographer Login
          </button>
          <button
            className="btn-hover"
            style={{
              background: gold,
              color: '#0E0E0E',
              border: 'none',
              padding: '0.5rem 1.25rem',
              borderRadius: '2px',
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
            onClick={() => {
              setSelectedRegion(null);
              setView('browse');
            }}
          >
            Book Now
          </button>
        </div>
      </nav>

      <div style={{ paddingTop: '64px' }}>
        {view === 'home' && (
          <HomeView
            setView={setView}
            setSelectedRegion={setSelectedRegion}
            onPhotographer={openPhotog}
            onGoPortal={onGoPortal}
          />
        )}
        {view === 'browse' && (
          <BrowseView
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            selectedSpecialty={selectedSpecialty}
            setSelectedSpecialty={setSelectedSpec}
            photographers={filtered}
            onPhotographer={openPhotog}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}
        {view === 'profile' && selectedPhotog && (
          <ProfileView
            photographer={selectedPhotog}
            onBack={() => setView('browse')}
            onBook={() => setView('booking')}
          />
        )}
        {view === 'booking' && selectedPhotog && (
          <BookingView
            photographer={selectedPhotog}
            step={bookingStep}
            setStep={setBookingStep}
            booking={booking}
            setBooking={setBooking}
            paymentDone={paymentDone}
            setPaymentDone={setPaymentDone}
            onBack={() => setView('profile')}
          />
        )}
        {view === 'how' && <HowItWorksView setView={setView} />}
      </div>

      <CFooter
        setView={setView}
        setSelectedRegion={setSelectedRegion}
        onGoPortal={onGoPortal}
      />
    </>
  );
}

// ── PHOTOGRAPHER CARD ─────────────────────────────────
function PhotographerCard({ p, onClick }) {
  return (
    <div
      className="card-hover"
      onClick={() => onClick(p)}
      style={{
        border: `1px solid rgba(200,169,126,0.12)`,
        borderRadius: '4px',
        overflow: 'hidden',
        cursor: 'pointer',
        background: 'rgba(255,255,255,0.02)',
      }}
    >
      <div
        style={{
          height: '180px',
          background: `linear-gradient(135deg,${p.accentColor}22,${p.accentColor}44)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: `linear-gradient(135deg,${p.accentColor},${p.accentColor}99)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Playfair Display',serif",
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#0E0E0E',
          }}
        >
          {p.avatar}
        </div>
        <div
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'rgba(14,14,14,0.8)',
            padding: '0.3rem 0.7rem',
            borderRadius: '20px',
            fontSize: '0.75rem',
            color: p.accentColor,
          }}
        >
          ★ {p.rating}
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: '1rem',
            left: '1rem',
            background: 'rgba(14,14,14,0.7)',
            padding: '0.25rem 0.6rem',
            borderRadius: '2px',
            fontSize: '0.7rem',
            color: 'rgba(240,237,230,0.7)',
          }}
        >
          {p.city}
        </div>
      </div>
      <div style={{ padding: '1.25rem' }}>
        <h3
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '1.1rem',
            color: '#F0EDE6',
            marginBottom: '0.3rem',
          }}
        >
          {p.name}
        </h3>
        <div
          style={{
            fontSize: '0.8rem',
            color: p.accentColor,
            marginBottom: '0.75rem',
          }}
        >
          {p.specialty.slice(0, 2).join(' · ')}
        </div>
        <p
          style={{
            fontSize: '0.85rem',
            color: 'rgba(240,237,230,0.55)',
            lineHeight: 1.5,
            marginBottom: '1rem',
            fontWeight: 300,
          }}
        >
          {p.bio.substring(0, 90)}…
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              color: gold,
              fontFamily: "'Playfair Display',serif",
              fontSize: '1rem',
            }}
          >
            From ${p.rate}
          </span>
          <span style={{ fontSize: '0.75rem', color: 'rgba(240,237,230,0.4)' }}>
            {p.reviews} reviews
          </span>
        </div>
      </div>
    </div>
  );
}

// ── HOME VIEW ─────────────────────────────────────────
function HomeView({ setView, setSelectedRegion, onPhotographer, onGoPortal }) {
  return (
    <div>
      <section
        style={{
          position: 'relative',
          minHeight: '92vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(135deg,#0E0E0E 0%,#1a1510 40%,#0E0E0E 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.06,
            backgroundImage:
              'radial-gradient(circle at 20% 50%,#C8A97E 0%,transparent 50%),radial-gradient(circle at 80% 20%,#9ABAC4 0%,transparent 40%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.04,
            backgroundImage: `linear-gradient(rgba(200,169,126,1) 1px,transparent 1px),linear-gradient(90deg,rgba(200,169,126,1) 1px,transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '4rem 2rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '2rem',
            }}
          >
            <div style={{ width: '40px', height: '1px', background: gold }} />
            <span
              style={{
                fontSize: '0.8rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: gold,
                opacity: 0.9,
              }}
            >
              Ontario's Premier Photography Marketplace
            </span>
          </div>
          <h1
            className="hero-text"
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: 'clamp(3rem,8vw,6rem)',
              fontWeight: 400,
              lineHeight: 1.05,
              maxWidth: '800px',
              marginBottom: '1.5rem',
            }}
          >
            Every moment
            <br />
            <em style={{ color: gold }}>deserves</em> to be
            <br />
            remembered.
          </h1>
          <p
            className="hero-sub"
            style={{
              fontSize: '1.25rem',
              fontWeight: 300,
              maxWidth: '520px',
              lineHeight: 1.7,
              color: 'rgba(240,237,230,0.75)',
              marginBottom: '3rem',
            }}
          >
            Connect with Ontario's finest freelance photographers. From newborn
            sessions to wedding days — book with confidence, pay securely.
          </p>
          <div
            className="hero-btns"
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
          >
            <button
              className="btn-hover"
              onClick={() => setView('browse')}
              style={{
                background: gold,
                color: '#0E0E0E',
                border: 'none',
                padding: '1rem 2.5rem',
                fontSize: '1rem',
                fontFamily: "'Cormorant Garamond',serif",
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                borderRadius: '2px',
              }}
            >
              Find Your Photographer
            </button>
            <button
              onClick={() => setView('how')}
              style={{
                background: 'transparent',
                color: gold,
                border: '1px solid rgba(200,169,126,0.4)',
                padding: '1rem 2.5rem',
                fontSize: '1rem',
                fontFamily: "'Cormorant Garamond',serif",
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                borderRadius: '2px',
              }}
            >
              How It Works
            </button>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '3rem',
              marginTop: '4rem',
              flexWrap: 'wrap',
            }}
          >
            {[
              ['240+', 'Photographers'],
              ['8', 'Ontario Regions'],
              ['12,000+', 'Sessions Booked'],
              ['4.9★', 'Average Rating'],
            ].map(([n, l]) => (
              <div key={l}>
                <div
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: '2rem',
                    fontWeight: 600,
                    color: gold,
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontSize: '0.8rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'rgba(240,237,230,0.5)',
                    marginTop: '0.25rem',
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Are you a photographer? Banner */}
      <section
        style={{
          background: 'rgba(200,169,126,0.06)',
          borderTop: `1px solid rgba(200,169,126,0.15)`,
          borderBottom: `1px solid rgba(200,169,126,0.15)`,
          padding: '1.5rem 2rem',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1.1rem',
                color: '#F0EDE6',
                marginBottom: '0.2rem',
              }}
            >
              Are you a photographer?
            </div>
            <p style={{ fontSize: '0.9rem', color: textDim, fontWeight: 300 }}>
              Join Lumina and grow your freelance business across Ontario.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button
              onClick={onGoPortal}
              className="btn-hover"
              style={{
                background: gold,
                color: '#0E0E0E',
                border: 'none',
                padding: '0.7rem 1.75rem',
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: '0.9rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                borderRadius: '2px',
              }}
            >
              Create Your Profile →
            </button>
            <button
              onClick={onGoPortal}
              style={{
                background: 'none',
                border: 'none',
                color: gold,
                cursor: 'pointer',
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: '0.85rem',
                letterSpacing: '0.05em',
              }}
            >
              Sign in to dashboard →
            </button>
          </div>
        </div>
      </section>

      {/* Regions */}
      <section
        style={{ padding: '5rem 2rem', maxWidth: '1200px', margin: '0 auto' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              marginBottom: '1rem',
            }}
          >
            <div
              style={{
                width: '60px',
                height: '1px',
                background: 'rgba(200,169,126,0.4)',
              }}
            />
            <span
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: gold,
              }}
            >
              Browse by Region
            </span>
            <div
              style={{
                width: '60px',
                height: '1px',
                background: 'rgba(200,169,126,0.4)',
              }}
            />
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '2.5rem',
              fontWeight: 400,
            }}
          >
            Photographers Across Ontario
          </h2>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))',
            gap: '1rem',
          }}
        >
          {REGIONS_LIST.map((r) => (
            <div
              key={r.id}
              className="card-hover region-card"
              onClick={() => {
                setSelectedRegion(r.id);
                setView('browse');
              }}
              style={{
                border: `1px solid rgba(200,169,126,0.15)`,
                borderRadius: '4px',
                padding: '1.5rem',
                cursor: 'pointer',
                background: 'rgba(255,255,255,0.02)',
                transition: 'all 0.3s ease',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '3px',
                  background: r.color,
                  borderRadius: '2px',
                  marginBottom: '1rem',
                }}
              />
              <h3
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  marginBottom: '0.5rem',
                }}
              >
                {r.name}
              </h3>
              <p
                style={{
                  fontSize: '0.85rem',
                  color: 'rgba(240,237,230,0.5)',
                  lineHeight: 1.5,
                }}
              >
                {r.cities.slice(0, 3).join(' · ')}…
              </p>
              <div
                style={{
                  marginTop: '1rem',
                  fontSize: '0.8rem',
                  color: r.color,
                }}
              >
                {PHOTOGRAPHERS.filter((p) => p.region === r.id).length}{' '}
                photographers →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section
        style={{
          padding: '5rem 2rem',
          background: 'rgba(255,255,255,0.02)',
          borderTop: `1px solid rgba(200,169,126,0.08)`,
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '3rem',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: gold,
                  marginBottom: '0.75rem',
                }}
              >
                Featured
              </div>
              <h2
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: '2.5rem',
                  fontWeight: 400,
                }}
              >
                Top-Rated Photographers
              </h2>
            </div>
            <button
              onClick={() => setView('browse')}
              style={{
                background: 'none',
                border: `1px solid rgba(200,169,126,0.3)`,
                color: gold,
                padding: '0.6rem 1.5rem',
                cursor: 'pointer',
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: '0.9rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                borderRadius: '2px',
              }}
            >
              View All
            </button>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))',
              gap: '1.5rem',
            }}
          >
            {PHOTOGRAPHERS.slice(0, 4).map((p) => (
              <PhotographerCard key={p.id} p={p} onClick={onPhotographer} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ── BROWSE VIEW ───────────────────────────────────────
function BrowseView({
  selectedRegion,
  setSelectedRegion,
  selectedSpecialty,
  setSelectedSpecialty,
  photographers,
  onPhotographer,
  searchQuery,
  setSearchQuery,
}) {
  const region = REGIONS_LIST.find((r) => r.id === selectedRegion);
  return (
    <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '3rem 2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '2.5rem',
            fontWeight: 400,
            marginBottom: '0.5rem',
          }}
        >
          {region ? region.name : 'All Ontario Photographers'}
        </h1>
        <p style={{ color: textDim, fontWeight: 300 }}>
          Showing {photographers.length} photographer
          {photographers.length !== 1 ? 's' : ''}
        </p>
      </div>
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name or city…"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: `1px solid rgba(200,169,126,0.2)`,
            borderRadius: '3px',
            padding: '0.6rem 1rem',
            color: '#F0EDE6',
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: '0.95rem',
            width: '240px',
            outline: 'none',
          }}
        />
        <select
          value={selectedRegion || ''}
          onChange={(e) => setSelectedRegion(e.target.value || null)}
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: `1px solid rgba(200,169,126,0.2)`,
            borderRadius: '3px',
            padding: '0.6rem 1rem',
            color: '#F0EDE6',
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: '0.95rem',
            outline: 'none',
          }}
        >
          <option value="">All Regions</option>
          {REGIONS_LIST.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </div>
      <div
        style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '2.5rem',
          flexWrap: 'wrap',
        }}
      >
        {SPECIALTIES_LIST.map((s) => (
          <button
            key={s}
            className="spec-tag"
            onClick={() => setSelectedSpecialty(s)}
            style={{
              background:
                selectedSpecialty === s
                  ? 'rgba(200,169,126,0.25)'
                  : 'rgba(255,255,255,0.04)',
              border: `1px solid ${
                selectedSpecialty === s ? '#C8A97E' : 'rgba(200,169,126,0.2)'
              }`,
              color:
                selectedSpecialty === s ? '#C8A97E' : 'rgba(240,237,230,0.6)',
              padding: '0.4rem 1rem',
              borderRadius: '20px',
              cursor: 'pointer',
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: '0.85rem',
              transition: 'all 0.2s',
            }}
          >
            {s}
          </button>
        ))}
      </div>
      {photographers.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '5rem 0',
            color: 'rgba(240,237,230,0.4)',
          }}
        >
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📷</div>
          <p
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '1.25rem',
            }}
          >
            No photographers found.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))',
            gap: '1.5rem',
          }}
        >
          {photographers.map((p) => (
            <PhotographerCard key={p.id} p={p} onClick={onPhotographer} />
          ))}
        </div>
      )}
    </div>
  );
}

// ── PROFILE VIEW ──────────────────────────────────────
function ProfileView({ photographer: p, onBack, onBook }) {
  const [activeTab, setActiveTab] = useState('about');
  const region = REGIONS_LIST.find((r) => r.id === p.region);
  return (
    <div
      style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '2rem 2rem 4rem',
      }}
    >
      <button
        onClick={onBack}
        style={{
          background: 'none',
          border: 'none',
          color: textDim,
          cursor: 'pointer',
          fontFamily: "'Cormorant Garamond',serif",
          fontSize: '0.9rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: '2rem',
        }}
      >
        ← Back to Search
      </button>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 350px',
          gap: '3rem',
          alignItems: 'start',
          marginBottom: '3rem',
        }}
      >
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2rem',
              marginBottom: '2rem',
            }}
          >
            <div
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: `linear-gradient(135deg,${p.accentColor},${p.accentColor}80)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Playfair Display',serif",
                fontSize: '2rem',
                fontWeight: 700,
                color: '#0E0E0E',
                flexShrink: 0,
              }}
            >
              {p.avatar}
            </div>
            <div>
              <h1
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: '2.2rem',
                  fontWeight: 400,
                  marginBottom: '0.3rem',
                }}
              >
                {p.name}
              </h1>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ color: p.accentColor, fontSize: '0.9rem' }}>
                  {p.city}, Ontario
                </span>
                <span
                  style={{
                    color: 'rgba(240,237,230,0.4)',
                    fontSize: '0.85rem',
                  }}
                >
                  ★ {p.rating} · {p.reviews} reviews
                </span>
                <span
                  style={{
                    color: 'rgba(240,237,230,0.4)',
                    fontSize: '0.85rem',
                  }}
                >
                  {p.booked} sessions booked
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  marginTop: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                {p.specialty.map((s) => (
                  <span
                    key={s}
                    style={{
                      background: `${p.accentColor}20`,
                      border: `1px solid ${p.accentColor}40`,
                      color: p.accentColor,
                      padding: '0.2rem 0.6rem',
                      borderRadius: '2px',
                      fontSize: '0.75rem',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '0',
              borderBottom: `1px solid rgba(200,169,126,0.15)`,
              marginBottom: '2rem',
            }}
          >
            {['about', 'portfolio', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  background: 'none',
                  border: 'none',
                  borderBottom:
                    activeTab === tab
                      ? `2px solid ${p.accentColor}`
                      : '2px solid transparent',
                  marginBottom: '-1px',
                  padding: '0.75rem 1.5rem',
                  color: activeTab === tab ? p.accentColor : textDim,
                  fontFamily: "'Cormorant Garamond',serif",
                  fontSize: '0.9rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {tab}
              </button>
            ))}
          </div>
          {activeTab === 'about' && (
            <div>
              <p
                style={{
                  fontSize: '1.05rem',
                  lineHeight: 1.8,
                  color: 'rgba(240,237,230,0.8)',
                  fontWeight: 300,
                  marginBottom: '2rem',
                }}
              >
                {p.bio}
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1.5rem',
                }}
              >
                <div
                  style={{
                    border: `1px solid rgba(200,169,126,0.1)`,
                    borderRadius: '4px',
                    padding: '1.25rem',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'rgba(240,237,230,0.4)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    Session Styles
                  </div>
                  {p.tags.map((t) => (
                    <div
                      key={t}
                      style={{
                        fontSize: '0.95rem',
                        color: 'rgba(240,237,230,0.75)',
                        padding: '0.3rem 0',
                        borderBottom: `1px solid rgba(200,169,126,0.07)`,
                      }}
                    >
                      {t}
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    border: `1px solid rgba(200,169,126,0.1)`,
                    borderRadius: '4px',
                    padding: '1.25rem',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'rgba(240,237,230,0.4)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    Region
                  </div>
                  <div
                    style={{
                      fontSize: '0.95rem',
                      color: 'rgba(240,237,230,0.75)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {p.city}, Ontario
                  </div>
                  <div
                    style={{
                      fontSize: '0.85rem',
                      color: 'rgba(240,237,230,0.45)',
                    }}
                  >
                    {region?.name}
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'portfolio' && (
            <div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2,1fr)',
                  gap: '1rem',
                }}
              >
                {p.portfolio.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      height: '160px',
                      background: `linear-gradient(${135 + i * 45}deg,${
                        p.accentColor
                      }18,${p.accentColor}35)`,
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'flex-start',
                      border: `1px solid rgba(200,169,126,0.1)`,
                      padding: '0.75rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.8rem',
                        color: 'rgba(240,237,230,0.7)',
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div>
              {[
                {
                  name: 'Sarah M.',
                  rating: 5,
                  text: 'Absolutely stunning photos. So patient with our newborn.',
                  date: 'March 2026',
                },
                {
                  name: 'James T.',
                  rating: 5,
                  text: "Captured moments we'll treasure forever. Professional and easy to work with.",
                  date: 'February 2026',
                },
                {
                  name: 'Priya K.',
                  rating: 4,
                  text: 'Wonderful experience. The photos turned out beautifully.',
                  date: 'January 2026',
                },
              ].map((r, i) => (
                <div
                  key={i}
                  style={{
                    border: `1px solid rgba(200,169,126,0.1)`,
                    borderRadius: '4px',
                    padding: '1.25rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Playfair Display',serif",
                        fontSize: '1rem',
                      }}
                    >
                      {r.name}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: textFaint }}>
                      {r.date}
                    </span>
                  </div>
                  <div
                    style={{
                      color: p.accentColor,
                      marginBottom: '0.5rem',
                      fontSize: '0.85rem',
                    }}
                  >
                    {'★'.repeat(r.rating)}
                  </div>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: textDim,
                      lineHeight: 1.6,
                      fontWeight: 300,
                    }}
                  >
                    {r.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Booking sidebar */}
        <div
          style={{
            border: `1px solid rgba(200,169,126,0.2)`,
            borderRadius: '4px',
            padding: '2rem',
            background: 'rgba(255,255,255,0.03)',
            position: 'sticky',
            top: '80px',
          }}
        >
          <div style={{ marginBottom: '1.5rem' }}>
            <div
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: textFaint,
                marginBottom: '0.4rem',
              }}
            >
              Starting from
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '2rem',
                color: gold,
              }}
            >
              ${p.rate.toLocaleString()}
            </div>
            <div
              style={{
                fontSize: '0.85rem',
                color: textFaint,
                marginTop: '0.25rem',
              }}
            >
              Deposit: ${p.depositRate} to secure your date
            </div>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <div
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: textFaint,
                marginBottom: '0.75rem',
              }}
            >
              Next Available
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {p.availability.slice(0, 4).map((d) => (
                <span
                  key={d}
                  className="date-pill"
                  style={{
                    border: `1px solid rgba(200,169,126,0.25)`,
                    borderRadius: '2px',
                    padding: '0.3rem 0.6rem',
                    fontSize: '0.78rem',
                    color: textDim,
                    cursor: 'pointer',
                  }}
                >
                  {new Date(d).toLocaleDateString('en-CA', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              ))}
            </div>
          </div>
          <button
            className="btn-hover"
            onClick={onBook}
            style={{
              width: '100%',
              background: gold,
              color: '#0E0E0E',
              border: 'none',
              padding: '1rem',
              fontSize: '1rem',
              fontFamily: "'Cormorant Garamond',serif",
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              borderRadius: '2px',
              marginBottom: '0.75rem',
            }}
          >
            Book This Photographer
          </button>
          <p
            style={{
              textAlign: 'center',
              fontSize: '0.78rem',
              color: textFaint,
            }}
          >
            Only ${p.depositRate} deposit required today
          </p>
          <div
            style={{
              borderTop: `1px solid rgba(200,169,126,0.1)`,
              marginTop: '1.5rem',
              paddingTop: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}
          >
            {[
              '✓ Free cancellation within 48 hours',
              '✓ Secure deposit protection',
              '✓ Verified professional',
            ].map((t) => (
              <div key={t} style={{ fontSize: '0.8rem', color: textFaint }}>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── BOOKING VIEW ──────────────────────────────────────
function BookingView({
  photographer: p,
  step,
  setStep,
  booking,
  setBooking,
  paymentDone,
  setPaymentDone,
  onBack,
}) {
  const [processing, setProcessing] = useState(false);
  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setPaymentDone(true);
      setStep(4);
    }, 2000);
  };
  const steps = ['Session Type', 'Date & Details', 'Your Info', 'Payment'];

  if (paymentDone)
    return (
      <div
        style={{
          maxWidth: '600px',
          margin: '4rem auto',
          padding: '2rem',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(200,169,126,0.15)',
            border: `2px solid ${gold}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            margin: '0 auto 2rem',
          }}
        >
          ✓
        </div>
        <h1
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '2rem',
            color: gold,
            marginBottom: '1rem',
          }}
        >
          Booking Confirmed!
        </h1>
        <p style={{ color: textDim, lineHeight: 1.8, marginBottom: '0.5rem' }}>
          Your session with{' '}
          <strong style={{ color: '#F0EDE6' }}>{p.name}</strong> is confirmed.
        </p>
        <p style={{ color: textDim, lineHeight: 1.8, marginBottom: '2rem' }}>
          A deposit of <strong style={{ color: gold }}>${p.depositRate}</strong>{' '}
          has been collected. Confirmation sent to{' '}
          <strong style={{ color: '#F0EDE6' }}>{booking.email}</strong>.
        </p>
        <div
          style={{
            border: `1px solid rgba(200,169,126,0.2)`,
            borderRadius: '4px',
            padding: '1.5rem',
            textAlign: 'left',
            marginBottom: '2rem',
            background: 'rgba(255,255,255,0.02)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
            }}
          >
            {[
              ['Photographer', p.name],
              ['Session', booking.sessionType],
              [
                'Date',
                booking.date
                  ? new Date(booking.date).toLocaleDateString('en-CA', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })
                  : 'TBD',
              ],
              ['Location', booking.city],
              ['Deposit Paid', `$${p.depositRate}`],
              [
                'Booking Ref',
                `LUM-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
              ],
            ].map(([k, v]) => (
              <div key={k}>
                <div
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: textFaint,
                    marginBottom: '0.25rem',
                  }}
                >
                  {k}
                </div>
                <div style={{ fontSize: '0.95rem' }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );

  return (
    <div
      style={{ maxWidth: '720px', margin: '0 auto', padding: '2rem 2rem 4rem' }}
    >
      <button
        onClick={onBack}
        style={{
          background: 'none',
          border: 'none',
          color: textDim,
          cursor: 'pointer',
          fontFamily: "'Cormorant Garamond',serif",
          fontSize: '0.9rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: '2rem',
        }}
      >
        ← Back to Profile
      </button>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '1.8rem',
            marginBottom: '0.25rem',
          }}
        >
          Book {p.name}
        </h1>
        <p style={{ color: textDim, fontWeight: 300 }}>
          Secure your date with a ${p.depositRate} deposit
        </p>
      </div>
      <div
        style={{ display: 'flex', alignItems: 'center', marginBottom: '3rem' }}
      >
        {steps.map((s, i) => (
          <div
            key={s}
            style={{
              display: 'flex',
              alignItems: 'center',
              flex: i < steps.length - 1 ? 1 : undefined,
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background:
                    step > i + 1
                      ? gold
                      : step === i + 1
                      ? 'rgba(200,169,126,0.2)'
                      : 'rgba(255,255,255,0.05)',
                  border: `2px solid ${
                    step >= i + 1 ? gold : 'rgba(200,169,126,0.2)'
                  }`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  color:
                    step > i + 1
                      ? '#0E0E0E'
                      : step === i + 1
                      ? gold
                      : 'rgba(240,237,230,0.3)',
                  fontWeight: 700,
                }}
              >
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <div
                style={{
                  fontSize: '0.65rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: step === i + 1 ? gold : 'rgba(240,237,230,0.35)',
                  whiteSpace: 'nowrap',
                }}
              >
                {s}
              </div>
            </div>
            {i < steps.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: '1px',
                  background:
                    step > i + 1
                      ? 'rgba(200,169,126,0.6)'
                      : 'rgba(200,169,126,0.15)',
                  margin: '0 0.5rem',
                  marginBottom: '1.2rem',
                }}
              />
            )}
          </div>
        ))}
      </div>
      <div
        style={{
          border: `1px solid rgba(200,169,126,0.15)`,
          borderRadius: '4px',
          padding: '2rem',
          background: 'rgba(255,255,255,0.02)',
        }}
      >
        {step === 1 && (
          <div>
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1.4rem',
                marginBottom: '1.5rem',
              }}
            >
              What type of session?
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.75rem',
              }}
            >
              {SESSION_TYPES.map((s) => (
                <div
                  key={s.id}
                  className="session-card"
                  onClick={() =>
                    setBooking({ ...booking, sessionType: s.label })
                  }
                  style={{
                    border: `1px solid ${
                      booking.sessionType === s.label
                        ? gold
                        : 'rgba(200,169,126,0.15)'
                    }`,
                    borderRadius: '4px',
                    padding: '1rem',
                    cursor: 'pointer',
                    background:
                      booking.sessionType === s.label
                        ? 'rgba(200,169,126,0.08)'
                        : 'transparent',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{s.icon}</span>
                  <div>
                    <div
                      style={{
                        fontSize: '0.9rem',
                        color:
                          booking.sessionType === s.label ? gold : '#F0EDE6',
                        marginBottom: '0.15rem',
                      }}
                    >
                      {s.label}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: textFaint }}>
                      {s.duration}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <PBtn
              disabled={!booking.sessionType}
              style={{
                marginTop: '1.5rem',
                opacity: booking.sessionType ? 1 : 0.4,
                cursor: booking.sessionType ? 'pointer' : 'not-allowed',
              }}
              onClick={() => booking.sessionType && setStep(2)}
            >
              Continue →
            </PBtn>
          </div>
        )}
        {step === 2 && (
          <div>
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1.4rem',
                marginBottom: '1.5rem',
              }}
            >
              Choose a date & share details
            </h2>
            <div style={{ marginBottom: '1.25rem' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: textFaint,
                  marginBottom: '0.5rem',
                }}
              >
                Available Dates
              </label>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '1rem',
                }}
              >
                {p.availability.map((d) => (
                  <button
                    key={d}
                    className="date-pill"
                    onClick={() => setBooking({ ...booking, date: d })}
                    style={{
                      background:
                        booking.date === d
                          ? 'rgba(200,169,126,0.25)'
                          : 'transparent',
                      border: `1px solid ${
                        booking.date === d ? gold : 'rgba(200,169,126,0.25)'
                      }`,
                      borderRadius: '3px',
                      padding: '0.5rem 1rem',
                      color: booking.date === d ? gold : textDim,
                      cursor: 'pointer',
                      fontFamily: "'Cormorant Garamond',serif",
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                    }}
                  >
                    {new Date(d).toLocaleDateString('en-CA', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </button>
                ))}
              </div>
            </div>
            <Inp
              label="City / Location"
              placeholder="e.g. Toronto, ON"
              value={booking.city}
              onChange={(e) => setBooking({ ...booking, city: e.target.value })}
            />
            <Tarea
              label="Notes for Photographer (optional)"
              rows={3}
              placeholder="Tell the photographer about your vision…"
              value={booking.notes}
              onChange={(e) =>
                setBooking({ ...booking, notes: e.target.value })
              }
            />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <GBtn onClick={() => setStep(1)}>← Back</GBtn>
              <PBtn
                disabled={!booking.date}
                style={{
                  opacity: booking.date ? 1 : 0.4,
                  cursor: booking.date ? 'pointer' : 'not-allowed',
                }}
                onClick={() => booking.date && setStep(3)}
              >
                Continue →
              </PBtn>
            </div>
          </div>
        )}
        {step === 3 && (
          <div>
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1.4rem',
                marginBottom: '1.5rem',
              }}
            >
              Your contact information
            </h2>
            <Inp
              label="Full Name"
              placeholder="Jane Smith"
              value={booking.name}
              onChange={(e) => setBooking({ ...booking, name: e.target.value })}
            />
            <Inp
              label="Email Address"
              type="email"
              placeholder="your@email.com"
              value={booking.email}
              onChange={(e) =>
                setBooking({ ...booking, email: e.target.value })
              }
            />
            <Inp
              label="Phone Number"
              type="tel"
              placeholder="+1 (416) 555-0000"
              value={booking.phone}
              onChange={(e) =>
                setBooking({ ...booking, phone: e.target.value })
              }
            />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <GBtn onClick={() => setStep(2)}>← Back</GBtn>
              <PBtn
                disabled={!booking.name || !booking.email}
                style={{
                  opacity: booking.name && booking.email ? 1 : 0.4,
                  cursor:
                    booking.name && booking.email ? 'pointer' : 'not-allowed',
                }}
                onClick={() => booking.name && booking.email && setStep(4)}
              >
                Continue →
              </PBtn>
            </div>
          </div>
        )}
        {step === 4 && (
          <div>
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1.4rem',
                marginBottom: '1.5rem',
              }}
            >
              Secure your booking
            </h2>
            <div
              style={{
                border: `1px solid rgba(200,169,126,0.15)`,
                borderRadius: '4px',
                padding: '1.25rem',
                marginBottom: '2rem',
                background: 'rgba(200,169,126,0.04)',
              }}
            >
              <div
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: textFaint,
                  marginBottom: '1rem',
                }}
              >
                Booking Summary
              </div>
              {[
                ['Photographer', p.name],
                ['Session', booking.sessionType],
                [
                  'Date',
                  booking.date
                    ? new Date(booking.date).toLocaleDateString('en-CA', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                      })
                    : '—',
                ],
                ['Location', booking.city || '—'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.4rem 0',
                    borderBottom: `1px solid rgba(200,169,126,0.07)`,
                  }}
                >
                  <span style={{ fontSize: '0.9rem', color: textDim }}>
                    {k}
                  </span>
                  <span style={{ fontSize: '0.9rem' }}>{v}</span>
                </div>
              ))}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.75rem 0 0',
                  marginTop: '0.25rem',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: '1rem',
                  }}
                >
                  Deposit Due Today
                </span>
                <span
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: '1.2rem',
                    color: gold,
                  }}
                >
                  ${p.depositRate}
                </span>
              </div>
            </div>
            <Inp label="Card Number" placeholder="1234 5678 9012 3456" />
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.5rem',
              }}
            >
              <Inp label="Expiry Date" placeholder="MM / YY" />
              <Inp label="CVV" placeholder="•••" />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <GBtn onClick={() => setStep(3)}>← Back</GBtn>
              <PBtn style={{ flex: 1 }} onClick={handlePay}>
                {processing ? 'Processing…' : `Pay $${p.depositRate} Deposit`}
              </PBtn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── HOW IT WORKS ──────────────────────────────────────
function HowItWorksView({ setView }) {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '3rem',
            fontWeight: 400,
            marginBottom: '1rem',
          }}
        >
          How Lumina Works
        </h1>
        <p style={{ color: textDim, fontSize: '1.1rem', fontWeight: 300 }}>
          Simple, secure, and stress-free booking.
        </p>
      </div>
      {[
        [
          '01',
          'Browse by Region',
          'Select your area of Ontario and filter by specialty, availability, and budget.',
        ],
        [
          '02',
          'Choose Your Photographer',
          'Read detailed profiles, view portfolio galleries, and check real-time availability.',
        ],
        [
          '03',
          'Book Your Session',
          'Select your session type, preferred date, and share your vision.',
        ],
        [
          '04',
          'Pay a Secure Deposit',
          'Confirm with a small deposit held in trust by Lumina until after your session.',
        ],
        [
          '05',
          'Enjoy Your Session',
          'Your photographer arrives prepared. Relax and let the magic happen.',
        ],
        [
          '06',
          'Receive Your Photos',
          'Edited photos delivered digitally within the agreed timeframe.',
        ],
      ].map((s) => (
        <div
          key={s[0]}
          style={{
            display: 'flex',
            gap: '2rem',
            padding: '2.5rem 0',
            borderBottom: `1px solid rgba(200,169,126,0.08)`,
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '3rem',
              fontWeight: 700,
              color: 'rgba(200,169,126,0.2)',
              lineHeight: 1,
              flexShrink: 0,
              width: '80px',
            }}
          >
            {s[0]}
          </div>
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1.3rem',
                marginBottom: '0.75rem',
              }}
            >
              {s[1]}
            </h3>
            <p style={{ color: textDim, lineHeight: 1.7, fontWeight: 300 }}>
              {s[2]}
            </p>
          </div>
        </div>
      ))}
      <div style={{ textAlign: 'center', marginTop: '4rem' }}>
        <PBtn onClick={() => setView('browse')}>Find Your Photographer</PBtn>
      </div>
    </div>
  );
}

// ── CUSTOMER FOOTER ───────────────────────────────────
function CFooter({ setView, setSelectedRegion, onGoPortal }) {
  return (
    <footer
      style={{
        borderTop: `1px solid rgba(200,169,126,0.1)`,
        padding: '4rem 2rem 2rem',
        background: 'rgba(0,0,0,0.3)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: '3rem',
            marginBottom: '3rem',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1.5rem',
                fontWeight: 700,
                color: gold,
                marginBottom: '1rem',
                letterSpacing: '0.05em',
              }}
            >
              LUMINA
            </div>
            <p
              style={{
                color: 'rgba(240,237,230,0.45)',
                lineHeight: 1.7,
                fontSize: '0.9rem',
                fontWeight: 300,
                maxWidth: '280px',
              }}
            >
              Ontario's premier photography marketplace. Connecting families
              with exceptional photographers since 2024.
            </p>
          </div>
          <div>
            <div
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'rgba(240,237,230,0.4)',
                marginBottom: '1rem',
              }}
            >
              Browse
            </div>
            {[
              [
                'All Photographers',
                () => {
                  setSelectedRegion(null);
                  setView('browse');
                },
              ],
              [
                'Toronto & GTA',
                () => {
                  setSelectedRegion('toronto');
                  setView('browse');
                },
              ],
              [
                'Ottawa Valley',
                () => {
                  setSelectedRegion('ottawa');
                  setView('browse');
                },
              ],
            ].map(([l, fn]) => (
              <button
                key={l}
                onClick={fn}
                style={{
                  display: 'block',
                  background: 'none',
                  border: 'none',
                  color: 'rgba(240,237,230,0.5)',
                  cursor: 'pointer',
                  fontFamily: "'Cormorant Garamond',serif",
                  fontSize: '0.9rem',
                  padding: '0.25rem 0',
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <div>
            <div
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'rgba(240,237,230,0.4)',
                marginBottom: '1rem',
              }}
            >
              Company
            </div>
            {[
              ['How It Works', () => setView('how')],
              ['Photographer Portal', onGoPortal],
              ['About Us', () => setView('home')],
            ].map(([l, fn]) => (
              <button
                key={l}
                onClick={fn}
                style={{
                  display: 'block',
                  background: 'none',
                  border: 'none',
                  color: 'rgba(240,237,230,0.5)',
                  cursor: 'pointer',
                  fontFamily: "'Cormorant Garamond',serif",
                  fontSize: '0.9rem',
                  padding: '0.25rem 0',
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <div>
            <div
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'rgba(240,237,230,0.4)',
                marginBottom: '1rem',
              }}
            >
              Support
            </div>
            {[
              'Help Centre',
              'Contact Us',
              'Privacy Policy',
              'Terms of Service',
            ].map((l) => (
              <div
                key={l}
                style={{
                  color: 'rgba(240,237,230,0.5)',
                  fontSize: '0.9rem',
                  padding: '0.25rem 0',
                  cursor: 'pointer',
                }}
              >
                {l}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            borderTop: `1px solid rgba(200,169,126,0.08)`,
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <p style={{ fontSize: '0.8rem', color: 'rgba(240,237,230,0.3)' }}>
            © 2026 Lumina Photography Marketplace. Ontario, Canada. All rights
            reserved.
          </p>
          <p style={{ fontSize: '0.8rem', color: 'rgba(240,237,230,0.3)' }}>
            Deposits held in trust · Secure payments · Verified photographers
          </p>
        </div>
      </div>
    </footer>
  );
}

// ═════════════════════════════════════════════════════════════
//  PHOTOGRAPHER PORTAL — LANDING
// ═════════════════════════════════════════════════════════════
function PortalLanding({ onSignup, onLogin, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }
    onLogin({
      name: 'Isabelle Fortier',
      email,
      city: 'Toronto',
      region: 'Toronto & GTA',
      specialty: ['Newborn', 'Baby & Toddler', 'Maternity'],
      bio: "Award-winning newborn photographer with 12 years of experience capturing life's tiniest moments.",
      rate: 350,
      depositRate: 150,
      avatar: 'IF',
      accentColor: gold,
      tags: ['Studio', 'Natural Light', 'In-Home'],
      availability: ['2026-05-03', '2026-05-07', '2026-05-10', '2026-05-14'],
      rating: 4.9,
      reviews: 124,
      portfolio: [],
      styles: [],
    });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
      }}
    >
      <div
        style={{
          background: `linear-gradient(135deg,#0e0e0e 0%,#1a1510 60%,#0e0e0e 100%)`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '4rem',
          position: 'relative',
          overflow: 'hidden',
          borderRight: `1px solid ${bdim}`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${bdim} 1px,transparent 1px),linear-gradient(90deg,${bdim} 1px,transparent 1px)`,
            backgroundSize: '60px 60px',
            opacity: 0.4,
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '2rem',
              fontWeight: 700,
              color: gold,
              letterSpacing: '0.1em',
              marginBottom: '0.4rem',
            }}
          >
            LUMINA
          </div>
          <div
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: textFaint,
              marginBottom: '3rem',
            }}
          >
            Photographer Portal
          </div>
          <h1
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '2.8rem',
              fontWeight: 400,
              lineHeight: 1.15,
              marginBottom: '1.5rem',
            }}
          >
            Your bookings,
            <br />
            <em style={{ color: gold }}>beautifully</em>
            <br />
            managed.
          </h1>
          <p
            style={{
              fontSize: '1.1rem',
              fontWeight: 300,
              color: textDim,
              lineHeight: 1.7,
              maxWidth: '380px',
              marginBottom: '3rem',
            }}
          >
            Build your profile, showcase your portfolio, and manage client
            bookings — all in one place across Ontario.
          </p>
          {[
            [
              '📅',
              'Real-time booking management',
              'Accept, decline & track all sessions',
            ],
            [
              '💳',
              'Secure deposit collection',
              'Clients pay through Lumina — you get paid',
            ],
            [
              '📊',
              'Earnings dashboard',
              'Track revenue, upcoming sessions & reviews',
            ],
          ].map(([icon, title, sub]) => (
            <div
              key={title}
              style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
                marginBottom: '1rem',
              }}
            >
              <span style={{ fontSize: '1.25rem', marginTop: '0.1rem' }}>
                {icon}
              </span>
              <div>
                <div style={{ fontSize: '0.95rem', marginBottom: '0.1rem' }}>
                  {title}
                </div>
                <div
                  style={{
                    fontSize: '0.82rem',
                    color: textFaint,
                    fontWeight: 300,
                  }}
                >
                  {sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '4rem',
          background: '#141414',
        }}
      >
        <div style={{ maxWidth: '380px', width: '100%', margin: '0 auto' }}>
          <button
            onClick={onBack}
            style={{
              background: 'none',
              border: 'none',
              color: textFaint,
              cursor: 'pointer',
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: '0.85rem',
              letterSpacing: '0.08em',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            ← Back to main site
          </button>
          <h2
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '1.8rem',
              fontWeight: 400,
              marginBottom: '0.5rem',
            }}
          >
            Welcome back
          </h2>
          <p
            style={{
              color: textDim,
              fontWeight: 300,
              marginBottom: '2.5rem',
              fontSize: '0.95rem',
            }}
          >
            Sign in to your photographer account
          </p>
          <Inp
            label="Email address"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Inp
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && (
            <div
              style={{
                color: '#C87E7E',
                fontSize: '0.85rem',
                marginBottom: '1rem',
                background: 'rgba(200,126,126,0.08)',
                border: '1px solid rgba(200,126,126,0.2)',
                borderRadius: '3px',
                padding: '0.6rem 1rem',
              }}
            >
              {error}
            </div>
          )}
          <PBtn
            style={{ width: '100%', marginBottom: '1rem' }}
            onClick={handleLogin}
          >
            Sign In
          </PBtn>
          <div
            style={{
              textAlign: 'center',
              color: textFaint,
              fontSize: '0.85rem',
              margin: '1.5rem 0',
            }}
          >
            — or —
          </div>
          <GBtn
            style={{ width: '100%', marginBottom: '2rem' }}
            onClick={onSignup}
          >
            Create a Photographer Account
          </GBtn>
          <div
            style={{
              background: 'rgba(200,169,126,0.06)',
              border: `1px solid ${bdim}`,
              borderRadius: '3px',
              padding: '0.75rem 1rem',
            }}
          >
            <div
              style={{
                fontSize: '0.7rem',
                color: textFaint,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '0.25rem',
              }}
            >
              Demo mode
            </div>
            <div
              style={{ fontSize: '0.8rem', color: textDim, fontWeight: 300 }}
            >
              Enter any email & password to preview the dashboard
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  PHOTOGRAPHER PORTAL — SIGN UP
// ═════════════════════════════════════════════════════════════
function PortalSignup({ onComplete, onBack }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    city: '',
    region: '',
    bio: '',
    specialties: [],
    styles: [],
    rate: '',
    depositRate: '',
    instagram: '',
    website: '',
    portfolioImages: [],
    availability: [],
  });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggle = (key, val) =>
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(val)
        ? f[key].filter((x) => x !== val)
        : [...f[key], val],
    }));
  const steps = [
    'Account',
    'Your Profile',
    'Specialties & Pricing',
    'Portfolio',
  ];
  const canAdvance = () => {
    if (step === 1)
      return form.firstName && form.lastName && form.email && form.password;
    if (step === 2) return form.city && form.region && form.bio;
    if (step === 3) return form.specialties.length > 0 && form.rate;
    return true;
  };

  const handleComplete = () =>
    onComplete({
      name: `${form.firstName} ${form.lastName}`,
      email: form.email,
      phone: form.phone,
      city: form.city,
      region: form.region,
      bio: form.bio,
      specialty: form.specialties,
      styles: form.styles,
      rate: parseFloat(form.rate) || 300,
      depositRate: parseFloat(form.depositRate) || 100,
      avatar: `${form.firstName[0] || '?'}${form.lastName[0] || '?'}`,
      accentColor: gold,
      tags: form.styles,
      availability: form.availability,
      portfolio: form.portfolioImages,
      rating: 0,
      reviews: 0,
      instagram: form.instagram,
      website: form.website,
    });

  return (
    <div
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
    >
      <div
        style={{
          borderBottom: `1px solid ${bdim}`,
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#141414',
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '1.25rem',
            fontWeight: 700,
            color: gold,
            letterSpacing: '0.08em',
          }}
        >
          LUMINA
        </div>
        <div style={{ display: 'flex', gap: '0' }}>
          {steps.map((s, i) => (
            <button
              key={s}
              className={`step-tab${step === i + 1 ? ' active' : ''}`}
              onClick={() => i + 1 < step && setStep(i + 1)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: '2px solid transparent',
                padding: '0.5rem 1.25rem',
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: '0.82rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color:
                  step === i + 1 ? gold : step > i + 1 ? textDim : textFaint,
                cursor: i + 1 < step ? 'pointer' : 'default',
              }}
            >
              <span
                style={{
                  marginRight: '0.4rem',
                  fontFamily: "'JetBrains Mono',monospace",
                  fontSize: '0.7rem',
                }}
              >
                {step > i + 1 ? '✓' : `0${i + 1}`}
              </span>
              {s}
            </button>
          ))}
        </div>
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            color: textFaint,
            cursor: 'pointer',
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: '0.85rem',
          }}
        >
          ← Back to login
        </button>
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '3rem 2rem',
        }}
      >
        <div style={{ width: '100%', maxWidth: '600px' }} className="fade-up">
          {step === 1 && (
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: '2rem',
                  fontWeight: 400,
                  marginBottom: '0.5rem',
                }}
              >
                Create your account
              </h2>
              <p
                style={{
                  color: textDim,
                  fontWeight: 300,
                  marginBottom: '2rem',
                }}
              >
                Let's start with the basics.
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0 1rem',
                }}
              >
                <Inp
                  label="First Name"
                  placeholder="Jane"
                  value={form.firstName}
                  onChange={(e) => set('firstName', e.target.value)}
                />
                <Inp
                  label="Last Name"
                  placeholder="Smith"
                  value={form.lastName}
                  onChange={(e) => set('lastName', e.target.value)}
                />
              </div>
              <Inp
                label="Email Address"
                type="email"
                placeholder="jane@yourstudio.com"
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
              />
              <Inp
                label="Password"
                type="password"
                placeholder="Create a strong password"
                value={form.password}
                onChange={(e) => set('password', e.target.value)}
              />
              <Inp
                label="Phone Number"
                type="tel"
                placeholder="+1 (416) 555-0000"
                value={form.phone}
                onChange={(e) => set('phone', e.target.value)}
              />
            </div>
          )}
          {step === 2 && (
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: '2rem',
                  fontWeight: 400,
                  marginBottom: '0.5rem',
                }}
              >
                Your photographer profile
              </h2>
              <p
                style={{
                  color: textDim,
                  fontWeight: 300,
                  marginBottom: '2rem',
                }}
              >
                This is what clients will see when they find you on Lumina.
              </p>
              <Inp
                label="City"
                placeholder="e.g. Toronto"
                value={form.city}
                onChange={(e) => set('city', e.target.value)}
              />
              <Sel
                label="Ontario Region"
                value={form.region}
                onChange={(e) => set('region', e.target.value)}
              >
                <option value="">Select your region…</option>
                {REGION_NAMES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </Sel>
              <Tarea
                label="Bio — Tell clients about yourself"
                rows={5}
                placeholder="Describe your photography style, experience, and what clients can expect…"
                value={form.bio}
                onChange={(e) => set('bio', e.target.value)}
              />
              <Inp
                label="Instagram (optional)"
                placeholder="@yourstudio"
                value={form.instagram}
                onChange={(e) => set('instagram', e.target.value)}
              />
              <Inp
                label="Website (optional)"
                placeholder="https://yourstudio.com"
                value={form.website}
                onChange={(e) => set('website', e.target.value)}
              />
            </div>
          )}
          {step === 3 && (
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: '2rem',
                  fontWeight: 400,
                  marginBottom: '0.5rem',
                }}
              >
                Specialties & Pricing
              </h2>
              <p
                style={{
                  color: textDim,
                  fontWeight: 300,
                  marginBottom: '2rem',
                }}
              >
                Select what you shoot and set your rates.
              </p>
              <div style={{ marginBottom: '1.75rem' }}>
                <div
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: textFaint,
                    marginBottom: '0.75rem',
                  }}
                >
                  Session Specialties{' '}
                  <span style={{ color: '#C87E7E' }}>*</span>
                </div>
                <div
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
                >
                  {SPECIALTIES_ALL.map((s) => (
                    <button
                      key={s}
                      className={`tag-pill${
                        form.specialties.includes(s) ? ' selected' : ''
                      }`}
                      onClick={() => toggle('specialties', s)}
                      style={{
                        background: 'transparent',
                        border: `1px solid ${bdim}`,
                        borderRadius: '20px',
                        padding: '0.35rem 0.9rem',
                        fontFamily: "'Cormorant Garamond',serif",
                        fontSize: '0.85rem',
                        color: textDim,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: '1.75rem' }}>
                <div
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: textFaint,
                    marginBottom: '0.75rem',
                  }}
                >
                  Session Styles
                </div>
                <div
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
                >
                  {SESSION_STYLES.map((s) => (
                    <button
                      key={s}
                      className={`tag-pill${
                        form.styles.includes(s) ? ' selected' : ''
                      }`}
                      onClick={() => toggle('styles', s)}
                      style={{
                        background: 'transparent',
                        border: `1px solid ${bdim}`,
                        borderRadius: '20px',
                        padding: '0.35rem 0.9rem',
                        fontFamily: "'Cormorant Garamond',serif",
                        fontSize: '0.85rem',
                        color: textDim,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0 1rem',
                }}
              >
                {[
                  ['Starting Rate (CAD) *', 'rate'],
                  ['Deposit Amount (CAD)', 'depositRate'],
                ].map(([lbl, key]) => (
                  <div key={key} style={{ marginBottom: '1.25rem' }}>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.7rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: textFaint,
                        marginBottom: '0.4rem',
                      }}
                    >
                      {lbl}
                    </label>
                    <div style={{ position: 'relative' }}>
                      <span
                        style={{
                          position: 'absolute',
                          left: '0.9rem',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: gold,
                        }}
                      >
                        $
                      </span>
                      <input
                        type="number"
                        placeholder={key === 'rate' ? '350' : '150'}
                        value={form[key]}
                        onChange={(e) => set(key, e.target.value)}
                        style={{
                          width: '100%',
                          background: 'rgba(255,255,255,0.04)',
                          border: `1px solid ${bdim}`,
                          borderRadius: '3px',
                          padding: '0.7rem 1rem 0.7rem 1.75rem',
                          color: '#F0EDE6',
                          fontSize: '0.95rem',
                          outline: 'none',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {step === 4 && (
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: '2rem',
                  fontWeight: 400,
                  marginBottom: '0.5rem',
                }}
              >
                Portfolio & Availability
              </h2>
              <p
                style={{
                  color: textDim,
                  fontWeight: 300,
                  marginBottom: '2rem',
                }}
              >
                Add portfolio labels and mark your available dates. You can
                always update later.
              </p>
              <div style={{ marginBottom: '1.75rem' }}>
                <div
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: textFaint,
                    marginBottom: '0.75rem',
                  }}
                >
                  Portfolio Gallery Labels
                </div>
                <PortfolioLabels
                  value={form.portfolioImages}
                  onChange={(v) => set('portfolioImages', v)}
                />
              </div>
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: textFaint,
                    marginBottom: '0.75rem',
                  }}
                >
                  Available Dates — Next 4 Weeks
                </div>
                <AvailabilityPicker
                  value={form.availability}
                  onChange={(v) => set('availability', v)}
                />
              </div>
            </div>
          )}
          <div
            style={{
              display: 'flex',
              gap: '1rem',
              marginTop: '2.5rem',
              justifyContent: 'space-between',
            }}
          >
            <GBtn onClick={() => (step > 1 ? setStep((s) => s - 1) : onBack())}>
              ← {step > 1 ? 'Back' : 'Cancel'}
            </GBtn>
            {step < 4 ? (
              <PBtn
                disabled={!canAdvance()}
                style={{
                  opacity: canAdvance() ? 1 : 0.4,
                  cursor: canAdvance() ? 'pointer' : 'not-allowed',
                }}
                onClick={() => canAdvance() && setStep((s) => s + 1)}
              >
                Continue →
              </PBtn>
            ) : (
              <PBtn onClick={handleComplete}>Launch My Profile →</PBtn>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioLabels({ value, onChange }) {
  const [input, setInput] = useState('');
  const add = () => {
    if (input.trim() && value.length < 8) {
      onChange([...value, input.trim()]);
      setInput('');
    }
  };
  return (
    <div>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="e.g. Newborn wraps, Golden hour families…"
          style={{
            flex: 1,
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid ${bdim}`,
            borderRadius: '3px',
            padding: '0.7rem 1rem',
            color: '#F0EDE6',
            fontSize: '0.9rem',
            outline: 'none',
          }}
        />
        <button
          onClick={add}
          style={{
            background: 'rgba(200,169,126,0.12)',
            border: `1px solid ${bdim}`,
            color: gold,
            padding: '0.7rem 1.25rem',
            borderRadius: '3px',
            cursor: 'pointer',
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: '0.85rem',
          }}
        >
          + Add
        </button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {value.map((v, i) => (
          <span
            key={i}
            style={{
              background: 'rgba(200,169,126,0.1)',
              border: `1px solid ${bdim}`,
              color: gold,
              padding: '0.3rem 0.75rem',
              borderRadius: '20px',
              fontSize: '0.82rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            {v}
            <span
              onClick={() => onChange(value.filter((_, j) => j !== i))}
              style={{ cursor: 'pointer', opacity: 0.6, fontSize: '0.75rem' }}
            >
              ✕
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

function AvailabilityPicker({ value, onChange }) {
  const days = [];
  const today = new Date('2026-04-21');
  for (let i = 1; i <= 28; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d.toISOString().split('T')[0]);
  }
  const toggle = (d) =>
    onChange(value.includes(d) ? value.filter((x) => x !== d) : [...value, d]);
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7,1fr)',
        gap: '0.35rem',
      }}
    >
      {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
        <div
          key={d}
          style={{
            textAlign: 'center',
            fontSize: '0.65rem',
            color: textFaint,
            padding: '0.25rem 0',
          }}
        >
          {d}
        </div>
      ))}
      {Array.from({ length: new Date(days[0]).getDay() }).map((_, i) => (
        <div key={`e${i}`} />
      ))}
      {days.map((d) => {
        const sel = value.includes(d);
        return (
          <button
            key={d}
            onClick={() => toggle(d)}
            style={{
              background: sel
                ? 'rgba(200,169,126,0.18)'
                : 'rgba(255,255,255,0.03)',
              border: `1px solid ${sel ? gold : bdim}`,
              borderRadius: '3px',
              padding: '0.5rem 0.25rem',
              cursor: 'pointer',
              color: sel ? gold : textDim,
              fontSize: '0.82rem',
              fontFamily: "'Cormorant Garamond',serif",
              transition: 'all 0.15s',
            }}
          >
            {new Date(d).getDate()}
          </button>
        );
      })}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  PHOTOGRAPHER PORTAL — DASHBOARD
// ═════════════════════════════════════════════════════════════
function PortalDashboard({ photographer: p, setPhotographer, onLogout }) {
  const [tab, setTab] = useState('overview');
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const pending = bookings.filter((b) => b.status === 'pending');
  const confirmed = bookings.filter((b) => b.status === 'confirmed');
  const totalEarned = confirmed.reduce((s, b) => s + b.deposit, 0);
  const upcoming = confirmed
    .filter((b) => new Date(b.date) >= new Date('2026-04-21'))
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const updateStatus = (id, status) => {
    setBookings((bs) => bs.map((b) => (b.id === id ? { ...b, status } : b)));
    if (selectedBooking?.id === id)
      setSelectedBooking((b) => ({ ...b, status }));
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: '◈' },
    { id: 'bookings', label: 'Bookings', icon: '📅', badge: pending.length },
    { id: 'profile', label: 'My Profile', icon: '👤' },
    { id: 'avail', label: 'Availability', icon: '🗓' },
    { id: 'earnings', label: 'Earnings', icon: '💰' },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '220px 1fr',
        background: '#0C0C0C',
      }}
    >
      <div
        style={{
          background: '#141414',
          borderRight: `1px solid ${bdim}`,
          display: 'flex',
          flexDirection: 'column',
          position: 'sticky',
          top: 0,
          height: '100vh',
        }}
      >
        <div
          style={{
            padding: '1.5rem 1.5rem 1rem',
            borderBottom: `1px solid ${bdim}`,
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '1.1rem',
              fontWeight: 700,
              color: gold,
              letterSpacing: '0.08em',
            }}
          >
            LUMINA
          </div>
          <div
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: textFaint,
              marginTop: '0.1rem',
            }}
          >
            Photographer Portal
          </div>
        </div>
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: `1px solid ${bdim}`,
          }}
        >
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: `linear-gradient(135deg,${gold},${gold}80)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Playfair Display',serif",
                fontSize: '0.9rem',
                fontWeight: 700,
                color: '#0E0E0E',
                flexShrink: 0,
              }}
            >
              {p.avatar}
            </div>
            <div>
              <div
                style={{
                  fontSize: '0.9rem',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {p.name}
              </div>
              <div style={{ fontSize: '0.72rem', color: textFaint }}>
                {p.city}
              </div>
            </div>
          </div>
          {p.rating > 0 ? (
            <div
              style={{ marginTop: '0.6rem', fontSize: '0.75rem', color: gold }}
            >
              ★ {p.rating} · {p.reviews} reviews
            </div>
          ) : (
            <div
              style={{
                marginTop: '0.6rem',
                fontSize: '0.72rem',
                color: textFaint,
                fontStyle: 'italic',
              }}
            >
              New profile — no reviews yet
            </div>
          )}
        </div>
        <nav style={{ flex: 1, padding: '0.75rem' }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item-dash${tab === item.id ? ' active' : ''}`}
              onClick={() => setTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                width: '100%',
                background: 'none',
                border: 'none',
                borderLeft: '2px solid transparent',
                padding: '0.65rem 0.75rem',
                cursor: 'pointer',
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: '0.9rem',
                color: textDim,
                borderRadius: '0 3px 3px 0',
                transition: 'all 0.2s',
                textAlign: 'left',
                marginBottom: '0.1rem',
              }}
            >
              <span
                style={{
                  fontSize: '0.9rem',
                  width: '18px',
                  textAlign: 'center',
                }}
              >
                {item.icon}
              </span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge > 0 && (
                <span
                  style={{
                    background: gold,
                    color: '#0E0E0E',
                    borderRadius: '10px',
                    padding: '0.05rem 0.45rem',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    fontFamily: "'JetBrains Mono',monospace",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div style={{ padding: '1rem 1.5rem', borderTop: `1px solid ${bdim}` }}>
          <button
            onClick={onLogout}
            style={{
              background: 'none',
              border: 'none',
              color: textFaint,
              cursor: 'pointer',
              fontFamily: "'Cormorant Garamond',serif",
              fontSize: '0.82rem',
              letterSpacing: '0.08em',
            }}
          >
            ← Back to main site
          </button>
        </div>
      </div>
      <div style={{ overflow: 'auto' }}>
        {tab === 'overview' && (
          <DashOverview
            p={p}
            bookings={bookings}
            pending={pending}
            confirmed={confirmed}
            upcoming={upcoming}
            totalEarned={totalEarned}
            onTabChange={setTab}
          />
        )}
        {tab === 'bookings' && (
          <DashBookings
            bookings={bookings}
            selected={selectedBooking}
            onSelect={setSelectedBooking}
            onUpdateStatus={updateStatus}
          />
        )}
        {tab === 'profile' && (
          <DashProfile p={p} setPhotographer={setPhotographer} />
        )}
        {tab === 'avail' && (
          <DashAvail p={p} setPhotographer={setPhotographer} />
        )}
        {tab === 'earnings' && (
          <DashEarnings
            bookings={bookings}
            confirmed={confirmed}
            totalEarned={totalEarned}
          />
        )}
      </div>
    </div>
  );
}

function DashOverview({
  p,
  bookings,
  pending,
  confirmed,
  upcoming,
  totalEarned,
  onTabChange,
}) {
  return (
    <div style={{ padding: '2.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '2rem',
            fontWeight: 400,
            marginBottom: '0.25rem',
          }}
        >
          Good afternoon, {p.name.split(' ')[0]} 👋
        </h1>
        <p style={{ color: textDim, fontWeight: 300 }}>
          Here's what's happening with your bookings today.
        </p>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: '1rem',
          marginBottom: '2.5rem',
        }}
      >
        {[
          [
            'Pending Requests',
            pending.length,
            '#C8B87E',
            'Need your response',
            'bookings',
          ],
          [
            'Confirmed Sessions',
            confirmed.length,
            '#7EC8A0',
            'Upcoming & paid',
            'bookings',
          ],
          [
            `Deposits Collected`,
            `$${totalEarned}`,
            gold,
            'Held by Lumina',
            'earnings',
          ],
          [
            'Total Bookings',
            bookings.length,
            '#9ABAC4',
            'All time',
            'bookings',
          ],
        ].map(([l, v, c, s, t]) => (
          <div
            key={l}
            className="stat-card"
            onClick={() => onTabChange(t)}
            style={{
              border: `1px solid ${bdim}`,
              borderRadius: '4px',
              padding: '1.25rem',
              background: '#141414',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: textFaint,
                marginBottom: '0.6rem',
              }}
            >
              {l}
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '2rem',
                fontWeight: 600,
                color: c,
                marginBottom: '0.25rem',
              }}
            >
              {v}
            </div>
            <div style={{ fontSize: '0.75rem', color: textFaint }}>{s}</div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.5rem',
        }}
      >
        <div
          style={{
            border: `1px solid ${bdim}`,
            borderRadius: '4px',
            background: '#141414',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '1.25rem 1.5rem',
              borderBottom: `1px solid ${bdim}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1rem',
              }}
            >
              Pending Requests
            </div>
            {pending.length > 0 && (
              <span
                style={{
                  background: 'rgba(200,184,126,0.15)',
                  color: '#C8B87E',
                  padding: '0.15rem 0.6rem',
                  borderRadius: '10px',
                  fontSize: '0.7rem',
                }}
              >
                {pending.length} new
              </span>
            )}
          </div>
          {pending.length === 0 ? (
            <div
              style={{
                padding: '2rem',
                textAlign: 'center',
                color: textFaint,
                fontSize: '0.9rem',
              }}
            >
              No pending requests 🎉
            </div>
          ) : (
            pending.slice(0, 3).map((b) => (
              <div
                key={b.id}
                style={{
                  padding: '1rem 1.5rem',
                  borderBottom: `1px solid rgba(200,169,126,0.06)`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                    {b.client}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: textFaint }}>
                    {b.session} ·{' '}
                    {new Date(b.date).toLocaleDateString('en-CA', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#C8B87E' }}>
                  ${b.deposit} deposit
                </div>
              </div>
            ))
          )}
          <div style={{ padding: '0.75rem 1.5rem' }}>
            <button
              onClick={() => onTabChange('bookings')}
              style={{
                background: 'none',
                border: 'none',
                color: gold,
                fontSize: '0.82rem',
                cursor: 'pointer',
                fontFamily: "'Cormorant Garamond',serif",
              }}
            >
              View all bookings →
            </button>
          </div>
        </div>
        <div
          style={{
            border: `1px solid ${bdim}`,
            borderRadius: '4px',
            background: '#141414',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '1.25rem 1.5rem',
              borderBottom: `1px solid ${bdim}`,
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1rem',
              }}
            >
              Upcoming Sessions
            </div>
          </div>
          {upcoming.length === 0 ? (
            <div
              style={{
                padding: '2rem',
                textAlign: 'center',
                color: textFaint,
                fontSize: '0.9rem',
              }}
            >
              No confirmed sessions yet
            </div>
          ) : (
            upcoming.slice(0, 4).map((b) => (
              <div
                key={b.id}
                style={{
                  padding: '1rem 1.5rem',
                  borderBottom: `1px solid rgba(200,169,126,0.06)`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
                >
                  <div
                    style={{
                      background: 'rgba(126,200,160,0.1)',
                      border: '1px solid rgba(126,200,160,0.2)',
                      borderRadius: '3px',
                      padding: '0.4rem 0.6rem',
                      textAlign: 'center',
                      minWidth: '44px',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono',monospace",
                        fontSize: '1rem',
                        color: '#7EC8A0',
                        lineHeight: 1,
                      }}
                    >
                      {new Date(b.date).getDate()}
                    </div>
                    <div
                      style={{
                        fontSize: '0.6rem',
                        color: '#7EC8A0',
                        textTransform: 'uppercase',
                      }}
                    >
                      {new Date(b.date).toLocaleDateString('en-CA', {
                        month: 'short',
                      })}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{ fontSize: '0.9rem', marginBottom: '0.15rem' }}
                    >
                      {b.client}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: textFaint }}>
                      {b.session} · {b.city}
                    </div>
                  </div>
                </div>
                <StatusBadge status={b.status} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function DashBookings({ bookings, selected, onSelect, onUpdateStatus }) {
  const [filter, setFilter] = useState('all');
  const filtered =
    filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: selected ? '1fr 380px' : '1fr',
        height: '100%',
      }}
    >
      <div
        style={{
          padding: '2.5rem',
          borderRight: selected ? `1px solid ${bdim}` : 'none',
        }}
      >
        <div style={{ marginBottom: '1.5rem' }}>
          <h1
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '2rem',
              fontWeight: 400,
              marginBottom: '0.25rem',
            }}
          >
            Bookings
          </h1>
          <p style={{ color: textDim, fontWeight: 300, fontSize: '0.9rem' }}>
            {bookings.length} total ·{' '}
            {bookings.filter((b) => b.status === 'pending').length} pending
            action
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '0',
            marginBottom: '1.5rem',
            borderBottom: `1px solid ${bdim}`,
          }}
        >
          {[
            ['all', 'All'],
            ['pending', 'Pending'],
            ['confirmed', 'Confirmed'],
            ['declined', 'Declined'],
          ].map(([val, label]) => (
            <button
              key={val}
              onClick={() => setFilter(val)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom:
                  filter === val
                    ? `2px solid ${gold}`
                    : '2px solid transparent',
                marginBottom: '-1px',
                padding: '0.6rem 1.25rem',
                color: filter === val ? gold : textDim,
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: '0.85rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {label}{' '}
              <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                (
                {
                  bookings.filter((b) =>
                    val === 'all' ? true : b.status === val
                  ).length
                }
                )
              </span>
            </button>
          ))}
        </div>
        <div
          style={{
            border: `1px solid ${bdim}`,
            borderRadius: '4px',
            overflow: 'hidden',
            background: '#141414',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 140px 120px 100px 100px',
              padding: '0.6rem 1.25rem',
              borderBottom: `1px solid ${bdim}`,
              background: '#1a1a1a',
            }}
          >
            {['Client & Session', 'Date', 'City', 'Deposit', 'Status'].map(
              (h) => (
                <div
                  key={h}
                  style={{
                    fontSize: '0.65rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: textFaint,
                  }}
                >
                  {h}
                </div>
              )
            )}
          </div>
          {filtered.map((b) => (
            <div
              key={b.id}
              className="booking-row"
              onClick={() => onSelect(selected?.id === b.id ? null : b)}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 140px 120px 100px 100px',
                padding: '1rem 1.25rem',
                borderBottom: `1px solid rgba(200,169,126,0.06)`,
                cursor: 'pointer',
                background:
                  selected?.id === b.id
                    ? 'rgba(200,169,126,0.05)'
                    : 'transparent',
                transition: 'background 0.15s',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: '0.9rem', marginBottom: '0.15rem' }}>
                  {b.client}
                </div>
                <div style={{ fontSize: '0.75rem', color: textFaint }}>
                  {b.id} · {b.session}
                </div>
              </div>
              <div style={{ fontSize: '0.85rem', color: textDim }}>
                {new Date(b.date).toLocaleDateString('en-CA', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
              <div style={{ fontSize: '0.85rem', color: textDim }}>
                {b.city}
              </div>
              <div style={{ fontSize: '0.85rem', color: gold }}>
                ${b.deposit}
              </div>
              <StatusBadge status={b.status} />
            </div>
          ))}
          {filtered.length === 0 && (
            <div
              style={{ padding: '3rem', textAlign: 'center', color: textFaint }}
            >
              No bookings found
            </div>
          )}
        </div>
      </div>
      {selected && (
        <div
          style={{ padding: '2.5rem', background: '#141414', overflow: 'auto' }}
          className="fade-up"
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '1.5rem',
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: '1.4rem',
                  fontWeight: 400,
                  marginBottom: '0.2rem',
                }}
              >
                {selected.client}
              </h2>
              <div
                style={{
                  fontSize: '0.75rem',
                  color: textFaint,
                  fontFamily: "'JetBrains Mono',monospace",
                }}
              >
                {selected.id}
              </div>
            </div>
            <button
              onClick={() => onSelect(null)}
              style={{
                background: 'none',
                border: 'none',
                color: textFaint,
                cursor: 'pointer',
                fontSize: '1.1rem',
              }}
            >
              ✕
            </button>
          </div>
          <StatusBadge status={selected.status} />
          <div
            style={{
              margin: '1.5rem 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '0',
            }}
          >
            {[
              ['Session Type', selected.session],
              [
                'Date',
                new Date(selected.date).toLocaleDateString('en-CA', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                }),
              ],
              ['Location', selected.city],
              ['Deposit', `$${selected.deposit} CAD`],
              [
                'Submitted',
                new Date(selected.submitted).toLocaleDateString('en-CA', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                }),
              ],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.65rem 0',
                  borderBottom: `1px solid rgba(200,169,126,0.06)`,
                }}
              >
                <span style={{ fontSize: '0.8rem', color: textFaint }}>
                  {k}
                </span>
                <span
                  style={{
                    fontSize: '0.85rem',
                    textAlign: 'right',
                    maxWidth: '200px',
                  }}
                >
                  {v}
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <div
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: textFaint,
                marginBottom: '0.5rem',
              }}
            >
              Client Contact
            </div>
            <div
              style={{
                fontSize: '0.85rem',
                color: textDim,
                marginBottom: '0.25rem',
              }}
            >
              📧 {selected.email}
            </div>
            <div style={{ fontSize: '0.85rem', color: textDim }}>
              📞 {selected.phone}
            </div>
          </div>
          {selected.notes && (
            <div
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${bdim}`,
                borderRadius: '3px',
                padding: '1rem',
                marginBottom: '1.5rem',
              }}
            >
              <div
                style={{
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: textFaint,
                  marginBottom: '0.5rem',
                }}
              >
                Client Notes
              </div>
              <p
                style={{
                  fontSize: '0.85rem',
                  color: textDim,
                  lineHeight: 1.65,
                  fontWeight: 300,
                }}
              >
                {selected.notes}
              </p>
            </div>
          )}
          {selected.status === 'pending' && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
              }}
            >
              <PBtn
                style={{
                  width: '100%',
                  background: '#7EC8A0',
                  color: '#0a1a12',
                }}
                onClick={() => onUpdateStatus(selected.id, 'confirmed')}
              >
                ✓ Confirm Booking
              </PBtn>
              <GBtn
                style={{
                  width: '100%',
                  borderColor: 'rgba(200,126,126,0.3)',
                  color: '#C87E7E',
                }}
                onClick={() => onUpdateStatus(selected.id, 'declined')}
              >
                ✕ Decline
              </GBtn>
            </div>
          )}
          {selected.status === 'confirmed' && (
            <div
              style={{
                background: 'rgba(126,200,160,0.06)',
                border: '1px solid rgba(126,200,160,0.2)',
                borderRadius: '3px',
                padding: '1rem',
                textAlign: 'center',
              }}
            >
              <div style={{ color: '#7EC8A0', fontSize: '0.85rem' }}>
                ✓ Confirmed — deposit of ${selected.deposit} held by Lumina
              </div>
            </div>
          )}
          {selected.status === 'declined' && (
            <div
              style={{
                background: 'rgba(200,126,126,0.06)',
                border: '1px solid rgba(200,126,126,0.2)',
                borderRadius: '3px',
                padding: '1rem',
                textAlign: 'center',
              }}
            >
              <div style={{ color: '#C87E7E', fontSize: '0.85rem' }}>
                Declined — client has been notified
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DashProfile({ p, setPhotographer }) {
  const [form, setForm] = useState({ ...p });
  const [saved, setSaved] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggle = (key, val) =>
    setForm((f) => ({
      ...f,
      [key]: (f[key] || []).includes(val)
        ? (f[key] || []).filter((x) => x !== val)
        : [...(f[key] || []), val],
    }));
  const save = () => {
    setPhotographer(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ padding: '2.5rem', maxWidth: '720px' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '2rem',
            fontWeight: 400,
            marginBottom: '0.25rem',
          }}
        >
          My Profile
        </h1>
        <p style={{ color: textDim, fontWeight: 300 }}>
          This is what clients see when they find you on Lumina.
        </p>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem',
          marginBottom: '2rem',
          padding: '1.25rem',
          background: '#141414',
          border: `1px solid ${bdim}`,
          borderRadius: '4px',
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: `linear-gradient(135deg,${gold},${gold}80)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Playfair Display',serif",
            fontSize: '1.4rem',
            fontWeight: 700,
            color: '#0E0E0E',
            flexShrink: 0,
          }}
        >
          {form.avatar || '?'}
        </div>
        <div>
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '1.2rem',
            }}
          >
            {form.name}
          </div>
          <div
            style={{
              fontSize: '0.85rem',
              color: textFaint,
              marginTop: '0.2rem',
            }}
          >
            {form.city} · {form.region}
          </div>
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '1.4rem',
              color: gold,
            }}
          >
            from ${form.rate}
          </div>
          <div style={{ fontSize: '0.75rem', color: textFaint }}>
            per session
          </div>
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0 1.5rem',
        }}
      >
        <Inp
          label="City"
          value={form.city}
          onChange={(e) => set('city', e.target.value)}
        />
        <Sel
          label="Ontario Region"
          value={form.region}
          onChange={(e) => set('region', e.target.value)}
        >
          {REGION_NAMES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </Sel>
      </div>
      <Tarea
        label="Bio"
        rows={5}
        value={form.bio}
        onChange={(e) => set('bio', e.target.value)}
      />
      <div style={{ marginBottom: '1.75rem' }}>
        <div
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: textFaint,
            marginBottom: '0.75rem',
          }}
        >
          Specialties
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {SPECIALTIES_ALL.map((s) => (
            <button
              key={s}
              className={`tag-pill${
                (form.specialty || []).includes(s) ? ' selected' : ''
              }`}
              onClick={() => toggle('specialty', s)}
              style={{
                background: 'transparent',
                border: `1px solid ${bdim}`,
                borderRadius: '20px',
                padding: '0.35rem 0.9rem',
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: '0.85rem',
                color: textDim,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0 1.5rem',
        }}
      >
        {[
          ['Starting Rate (CAD)', 'rate'],
          ['Deposit Amount (CAD)', 'depositRate'],
        ].map(([lbl, key]) => (
          <div key={key} style={{ marginBottom: '1.25rem' }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: textFaint,
                marginBottom: '0.4rem',
              }}
            >
              {lbl}
            </label>
            <div style={{ position: 'relative' }}>
              <span
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: gold,
                }}
              >
                $
              </span>
              <input
                type="number"
                value={form[key]}
                onChange={(e) => set(key, e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.04)',
                  border: `1px solid ${bdim}`,
                  borderRadius: '3px',
                  padding: '0.7rem 1rem 0.7rem 1.75rem',
                  color: '#F0EDE6',
                  fontSize: '0.95rem',
                  outline: 'none',
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <Inp
        label="Instagram (optional)"
        value={form.instagram || ''}
        onChange={(e) => set('instagram', e.target.value)}
        placeholder="@yourstudio"
      />
      <Inp
        label="Website (optional)"
        value={form.website || ''}
        onChange={(e) => set('website', e.target.value)}
        placeholder="https://yourstudio.com"
      />
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          alignItems: 'center',
          marginTop: '0.5rem',
        }}
      >
        <PBtn onClick={save}>Save Profile</PBtn>
        {saved && (
          <span style={{ color: '#7EC8A0', fontSize: '0.9rem' }}>
            ✓ Saved successfully
          </span>
        )}
      </div>
    </div>
  );
}

function DashAvail({ p, setPhotographer }) {
  const [availability, setAvailability] = useState(p.availability || []);
  const [saved, setSaved] = useState(false);
  const days = [];
  const start = new Date('2026-04-21');
  for (let i = 1; i <= 56; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push(d.toISOString().split('T')[0]);
  }
  const toggle = (d) =>
    setAvailability((a) =>
      a.includes(d) ? a.filter((x) => x !== d) : [...a, d]
    );
  const save = () => {
    setPhotographer((ph) => ({ ...ph, availability }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };
  const weeks = [];
  let week = [];
  const firstDow = new Date(days[0]).getDay();
  for (let i = 0; i < firstDow; i++) week.push(null);
  days.forEach((d) => {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  });
  if (week.length) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }

  return (
    <div style={{ padding: '2.5rem', maxWidth: '700px' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '2rem',
            fontWeight: 400,
            marginBottom: '0.25rem',
          }}
        >
          Availability
        </h1>
        <p style={{ color: textDim, fontWeight: 300 }}>
          Select the dates you're available for bookings.
        </p>
      </div>
      <div
        style={{
          border: `1px solid ${bdim}`,
          borderRadius: '4px',
          background: '#141414',
          padding: '1.5rem',
          marginBottom: '1.5rem',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7,1fr)',
            gap: '0.4rem',
            marginBottom: '0.5rem',
          }}
        >
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div
              key={d}
              style={{
                textAlign: 'center',
                fontSize: '0.65rem',
                letterSpacing: '0.08em',
                color: textFaint,
                padding: '0.25rem 0',
                textTransform: 'uppercase',
              }}
            >
              {d}
            </div>
          ))}
        </div>
        {weeks.map((week, wi) => (
          <div
            key={wi}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7,1fr)',
              gap: '0.4rem',
              marginBottom: '0.4rem',
            }}
          >
            {week.map((d, di) => {
              if (!d) return <div key={`e${di}`} />;
              const sel = availability.includes(d);
              const isBooked = MOCK_BOOKINGS.some(
                (b) => b.date === d && b.status === 'confirmed'
              );
              return (
                <button
                  key={d}
                  onClick={() => !isBooked && toggle(d)}
                  style={{
                    background: isBooked
                      ? 'rgba(126,200,160,0.15)'
                      : sel
                      ? 'rgba(200,169,126,0.18)'
                      : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${
                      isBooked ? 'rgba(126,200,160,0.4)' : sel ? gold : bdim
                    }`,
                    borderRadius: '3px',
                    padding: '0.5rem 0.25rem',
                    cursor: isBooked ? 'not-allowed' : 'pointer',
                    color: isBooked ? '#7EC8A0' : sel ? gold : textDim,
                    fontSize: '0.82rem',
                    fontFamily: "'Cormorant Garamond',serif",
                    transition: 'all 0.15s',
                    textAlign: 'center',
                  }}
                >
                  {new Date(d).getDate()}
                  {isBooked && (
                    <div
                      style={{
                        fontSize: '0.5rem',
                        color: '#7EC8A0',
                        lineHeight: 1,
                        marginTop: '0.1rem',
                      }}
                    >
                      booked
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          gap: '1.5rem',
          marginBottom: '1.5rem',
          fontSize: '0.8rem',
          color: textFaint,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span
            style={{
              width: '12px',
              height: '12px',
              background: 'rgba(200,169,126,0.18)',
              border: `1px solid ${gold}`,
              borderRadius: '2px',
              display: 'inline-block',
            }}
          />{' '}
          Available
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span
            style={{
              width: '12px',
              height: '12px',
              background: 'rgba(126,200,160,0.15)',
              border: '1px solid rgba(126,200,160,0.4)',
              borderRadius: '2px',
              display: 'inline-block',
            }}
          />{' '}
          Client Booked
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span
            style={{
              width: '12px',
              height: '12px',
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${bdim}`,
              borderRadius: '2px',
              display: 'inline-block',
            }}
          />{' '}
          Unavailable
        </span>
      </div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <PBtn onClick={save}>Save Availability</PBtn>
        <span style={{ fontSize: '0.85rem', color: textFaint }}>
          {availability.length} date{availability.length !== 1 ? 's' : ''}{' '}
          marked available
        </span>
        {saved && (
          <span style={{ color: '#7EC8A0', fontSize: '0.9rem' }}>✓ Saved</span>
        )}
      </div>
    </div>
  );
}

function DashEarnings({ bookings, confirmed, totalEarned }) {
  const lumFee = Math.round(totalEarned * 0.15);
  const net = totalEarned - lumFee;
  const byMonth = {};
  confirmed.forEach((b) => {
    const m = new Date(b.date).toLocaleDateString('en-CA', {
      month: 'long',
      year: 'numeric',
    });
    if (!byMonth[m]) byMonth[m] = { sessions: 0, deposits: 0 };
    byMonth[m].sessions++;
    byMonth[m].deposits += b.deposit;
  });

  return (
    <div style={{ padding: '2.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: '2rem',
            fontWeight: 400,
            marginBottom: '0.25rem',
          }}
        >
          Earnings
        </h1>
        <p style={{ color: textDim, fontWeight: 300 }}>
          Track your deposits and payouts through Lumina.
        </p>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: '1rem',
          marginBottom: '2.5rem',
        }}
      >
        {[
          [
            'Total Deposits Collected',
            `$${totalEarned}`,
            'From confirmed sessions',
            gold,
          ],
          [
            'Lumina Platform Fee (15%)',
            `-$${lumFee}`,
            'Deducted automatically',
            '#C87E7E',
          ],
          [
            'Your Net Earnings',
            `$${net}`,
            'Pending payout to your bank',
            '#7EC8A0',
          ],
        ].map(([l, v, s, c]) => (
          <div
            key={l}
            style={{
              border: `1px solid ${bdim}`,
              borderRadius: '4px',
              padding: '1.5rem',
              background: '#141414',
            }}
          >
            <div
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: textFaint,
                marginBottom: '0.75rem',
              }}
            >
              {l}
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '2.2rem',
                fontWeight: 600,
                color: c,
                marginBottom: '0.25rem',
              }}
            >
              {v}
            </div>
            <div style={{ fontSize: '0.75rem', color: textFaint }}>{s}</div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.5rem',
          marginBottom: '1.5rem',
        }}
      >
        <div
          style={{
            border: `1px solid ${bdim}`,
            borderRadius: '4px',
            background: '#141414',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '1.25rem 1.5rem',
              borderBottom: `1px solid ${bdim}`,
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1rem',
              }}
            >
              Monthly Breakdown
            </div>
          </div>
          {Object.entries(byMonth).length === 0 ? (
            <div
              style={{
                padding: '2rem',
                textAlign: 'center',
                color: textFaint,
                fontSize: '0.9rem',
              }}
            >
              No confirmed sessions yet
            </div>
          ) : (
            Object.entries(byMonth).map(([month, data]) => (
              <div
                key={month}
                style={{
                  padding: '1rem 1.5rem',
                  borderBottom: `1px solid rgba(200,169,126,0.06)`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.9rem', marginBottom: '0.15rem' }}>
                    {month}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: textFaint }}>
                    {data.sessions} session{data.sessions !== 1 ? 's' : ''}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.95rem', color: gold }}>
                    ${data.deposits}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: textFaint }}>
                    gross deposits
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div
          style={{
            border: `1px solid ${bdim}`,
            borderRadius: '4px',
            background: '#141414',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '1.25rem 1.5rem',
              borderBottom: `1px solid ${bdim}`,
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: '1rem',
              }}
            >
              Payout Information
            </div>
          </div>
          <div style={{ padding: '1.5rem' }}>
            <p
              style={{
                fontSize: '0.85rem',
                color: textDim,
                lineHeight: 1.65,
                fontWeight: 300,
                marginBottom: '1.25rem',
              }}
            >
              Deposits are held in trust by Lumina until 48 hours after your
              session. Payouts are sent to your linked bank account on a rolling
              2-day basis.
            </p>
            {[
              ['Platform fee', '15% of deposits'],
              ['Stripe processing', 'Covered by Lumina'],
              ['Payout timing', '2 business days'],
              ['Minimum payout', '$50 CAD'],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.4rem 0',
                  borderBottom: `1px solid rgba(200,169,126,0.05)`,
                  fontSize: '0.82rem',
                }}
              >
                <span style={{ color: textFaint }}>{k}</span>
                <span style={{ color: textDim }}>{v}</span>
              </div>
            ))}
            <div
              style={{
                background: 'rgba(200,169,126,0.05)',
                border: `1px solid ${bdim}`,
                borderRadius: '3px',
                padding: '1rem',
                marginTop: '1rem',
              }}
            >
              <div
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: textFaint,
                  marginBottom: '0.4rem',
                }}
              >
                Bank account
              </div>
              <div
                style={{
                  fontSize: '0.85rem',
                  color: textDim,
                  marginBottom: '0.5rem',
                }}
              >
                Not connected yet
              </div>
              <button
                style={{
                  background: 'none',
                  border: `1px solid ${bdim}`,
                  color: gold,
                  padding: '0.4rem 1rem',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontFamily: "'Cormorant Garamond',serif",
                  fontSize: '0.82rem',
                }}
              >
                Connect Bank Account →
              </button>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          border: `1px solid ${bdim}`,
          borderRadius: '4px',
          background: '#141414',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: `1px solid ${bdim}`,
          }}
        >
          <div
            style={{ fontFamily: "'Playfair Display',serif", fontSize: '1rem' }}
          >
            Transaction History
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 140px 100px 100px 120px',
            padding: '0.5rem 1.25rem',
            background: '#1a1a1a',
            borderBottom: `1px solid ${bdim}`,
          }}
        >
          {['Client', 'Date', 'Deposit', 'Fee', 'Status'].map((h) => (
            <div
              key={h}
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: textFaint,
              }}
            >
              {h}
            </div>
          ))}
        </div>
        {confirmed.map((b) => (
          <div
            key={b.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 140px 100px 100px 120px',
              padding: '0.9rem 1.25rem',
              borderBottom: `1px solid rgba(200,169,126,0.05)`,
              alignItems: 'center',
            }}
          >
            <div style={{ fontSize: '0.88rem' }}>{b.client}</div>
            <div style={{ fontSize: '0.82rem', color: textDim }}>
              {new Date(b.date).toLocaleDateString('en-CA', {
                month: 'short',
                day: 'numeric',
              })}
            </div>
            <div style={{ fontSize: '0.88rem', color: gold }}>${b.deposit}</div>
            <div style={{ fontSize: '0.88rem', color: '#C87E7E' }}>
              -${Math.round(b.deposit * 0.15)}
            </div>
            <span
              style={{
                background: 'rgba(126,200,160,0.1)',
                color: '#7EC8A0',
                border: '1px solid rgba(126,200,160,0.25)',
                padding: '0.15rem 0.6rem',
                borderRadius: '10px',
                fontSize: '0.7rem',
              }}
            >
              Pending Payout
            </span>
          </div>
        ))}
        {bookings
          .filter((b) => b.status === 'declined')
          .map((b) => (
            <div
              key={b.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 140px 100px 100px 120px',
                padding: '0.9rem 1.25rem',
                borderBottom: `1px solid rgba(200,169,126,0.05)`,
                alignItems: 'center',
                opacity: 0.5,
              }}
            >
              <div style={{ fontSize: '0.88rem' }}>{b.client}</div>
              <div style={{ fontSize: '0.82rem', color: textDim }}>
                {new Date(b.date).toLocaleDateString('en-CA', {
                  month: 'short',
                  day: 'numeric',
                })}
              </div>
              <div style={{ fontSize: '0.88rem', color: textDim }}>
                ${b.deposit}
              </div>
              <div style={{ fontSize: '0.88rem', color: textFaint }}>—</div>
              <span
                style={{
                  background: 'rgba(200,126,126,0.08)',
                  color: '#C87E7E',
                  border: '1px solid rgba(200,126,126,0.2)',
                  padding: '0.15rem 0.6rem',
                  borderRadius: '10px',
                  fontSize: '0.7rem',
                }}
              >
                Refunded
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}
