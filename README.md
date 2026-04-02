# 🏌️ Fairway — Impactful Golf Dashboard

A modern SaaS-style dashboard where golfers can track their scores, compete on a leaderboard, and contribute to charity — all in one place.

---

## 🚀 Live Features

* 🔐 **Authentication**

  * Email & Password login
  * Google OAuth login (Supabase)

* 👤 **User Profiles**

  * Username support
  * Editable profile
  * Auto profile creation

* 📊 **Dashboard**

  * Score tracking (last 5 games)
  * Average score calculation
  * Charity contribution overview

* 🏆 **Leaderboard**

  * Real-time ranking
  * Top 3 highlighted (🥇🥈🥉)
  * Current user highlighted

* ➕ **Score System**

  * Add new scores
  * Auto refresh data
  * Stored securely in database

---

## 🧠 Tech Stack

### Frontend

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Lucide Icons

### Backend

* Supabase (Auth + Database)
* PostgreSQL
* Row Level Security (RLS)

---

## 🔐 Security (RLS Policies)

All user data is protected using Supabase RLS:

```sql
-- Users can read their own profile
auth.uid() = id

-- Users can manage their own scores
auth.uid() = user_id
```

---

## 🗄️ Database Structure

### `profiles`

| Column   | Type |
| -------- | ---- |
| id       | uuid |
| email    | text |
| username | text |

### `scores`

| Column     | Type      |
| ---------- | --------- |
| id         | uuid      |
| user_id    | uuid      |
| score      | int       |
| created_at | timestamp |

### `leaderboard` (VIEW)

```sql
create view leaderboard as
select 
  p.username,
  s.user_id,
  avg(s.score) as avg_score,
  count(*) as total_games
from scores s
join profiles p on p.id = s.user_id
group by s.user_id, p.username
order by avg_score desc;
```

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```bash
git clone https://github.com/your-username/fairway.git
cd fairway
```

---

### 2. Install Dependencies

```bash
npm install
# or
bun install
```

---

### 3. Setup Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

---

### 4. Run Project

```bash
npm run dev
```

Open:
👉 http://localhost:3000

---

## 🎯 Project Highlights

* Clean component-based architecture
* Real-time UI updates
* Secure database design
* Modern SaaS-style UI
* Fully responsive layout

---

## 💡 Future Improvements

* Avatar upload system
* Dark / Light mode toggle
* Payment integration (Stripe)
* Real-time updates (subscriptions)

---

## 👨‍💻 Author

**Bishal Pal**

---

## ⭐ If you like this project

Give it a ⭐ on GitHub — it helps a lot!
