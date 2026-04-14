# GlamNest — Frontend

> Discover, compare and book the finest beauty salons near you.

GlamNest is a full-stack beauty services aggregator platform built with Next.js. Customers can browse beauty salons by category, view detailed salon profiles, book appointments and leave reviews — all in one elegant destination.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** JavaScript
- **Styling:** CSS-in-JS (inline styles) + Google Fonts
- **Fonts:** Playfair Display, Inter
- **Images:** Unsplash (free HD photos)
- **Authentication:** JWT (stored in localStorage)

---

## Features

- 🎬 Full screen auto-sliding hero with 7 beauty category slides
- ⭕ Circle category browser with hover animations
- 🏆 Featured salons grid with HD images and ratings
- 📖 How it works section with oval women photos
- 🔐 Login page — glassmorphism card over full screen HD background
- 📝 Signup page — customer and business roles
- 🌸 Luxury warm editorial design — cream, beige, caramel, gold palette
- 📱 Responsive layout

---

## Pages

| Page | Route |
|---|---|
| Home | `/` |
| Login | `/login` |
| Signup | `/signup` |
| Salons Listing | `/salons` (coming soon) |
| Salon Detail | `/salons/:id` (coming soon) |
| Booking | `/booking` (coming soon) |

---

## Getting Started

### Prerequisites
- Node.js v18+
- npm v9+
- GlamNest backend running on `http://localhost:5000`

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/glamnest-frontend.git

# Go into the project
cd glamnest-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure
src/
├── app/
│   ├── page.js              # Home page
│   ├── layout.js            # Root layout with Navbar + Footer
│   ├── globals.css          # Global styles and CSS variables
│   ├── login/
│   │   └── page.js          # Login page
│   └── signup/
│       └── page.js          # Signup page
├── components/
│   ├── Navbar.js            # Sticky glassmorphism navbar
│   ├── HeroSection.js       # Auto-sliding hero
│   ├── CategoriesSection.js # Circle category cards
│   ├── FeaturedSalons.js    # Salon grid cards
│   ├── HowItWorks.js        # Steps with oval photos
│   └── Footer.js            # Dark luxury footer
└── lib/
└── api.js               # All API calls to backend

---

## Environment

No `.env` file needed for frontend. The backend URL is set in `src/lib/api.js`:

```js
const API_URL = "http://localhost:5000/api"
```

---

## Color Palette

| Variable | Color | Usage |
|---|---|---|
| `--cream` | `#faf6f1` | Page background |
| `--caramel` | `#c49a6c` | Primary accent |
| `--brown` | `#6b4226` | Buttons, headings |
| `--gold` | `#c9a96e` | Hero accents |
| `--dark` | `#1a0e08` | Dark text |
| `--muted` | `#8a7060` | Subtle text |

---

## Upcoming Features

- [ ] Salons listing page with filters
- [ ] Individual salon profile page
- [ ] Booking system with calendar
- [ ] Business owner dashboard
- [ ] AI smart recommendations
- [ ] AI chatbot assistant
- [ ] Review sentiment analysis
- [ ] Mobile responsive improvements

---

## Author

**Vaishnavi**
Full Stack Developer and AI/ML Engineer
Building GlamNest 

---

## License

MIT License — free to use and modify.