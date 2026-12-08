# Zerodha Clone – Stock Trading Dashboard

A full-stack stock trading platform inspired by the Zerodha Kite interface. This project is built to practice full-stack web development using the MERN stack, including user authentication, session management, and a trading dashboard.

🔗 **Live Demo:** [https://zerodha-pale-gilt.vercel.app/](https://zerodha-pale-gilt.vercel.app/)

📂 **GitHub Repository:** [https://github.com/codeWith-Vishal56/Zerodha](https://github.com/codeWith-Vishal56/Zerodha)

---

## 🚀 Features

### Authentication
- User registration and login.
- Passport.js authentication with Local Strategy.
- Session-based authentication using Express Session.
- Persistent sessions using MongoDB.
- Protected dashboard access.

### Trading Dashboard
- Interactive trading dashboard inspired by Zerodha Kite.
- Watchlist interface.
- Buy and Sell action windows.
- Holdings and positions overview.
- Orders management.
- Funds section.
- Stock-related charts and visualizations.

### Other Features
- React-based user interface.
- REST API integration.
- Responsive layouts using Bootstrap.
- Frontend and dashboard hosted under one domain.
- Backend deployed separately on Render.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend and dashboard |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| Passport.js | User authentication |
| Express Session | Session management |
| MongoDB Store | Persistent session storage |
| Axios | API requests |
| Bootstrap | UI styling |
| Chart.js | Data visualization |
| Vite | Frontend development and build tool |
| Vercel | Frontend deployment |
| Render | Backend deployment |

---

## 📁 Project Structure

```text
Zerodha/
│
├── Backend/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── dashboard/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── package.json
└── vercel.json
```

---

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/codeWith-Vishal56/Zerodha.git
cd Zerodha
```

### 2. Install dependencies

Install dependencies for each application:

```bash
cd Backend
npm install

cd ../Frontend
npm install

cd ../dashboard
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `Backend` directory.

Add the required environment variables:

```env
PORT=8080
MONGO_URL=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
```

Use your own MongoDB connection string and a strong session secret. Never commit your `.env` file to GitHub.

### 4. Start the backend

```bash
cd Backend
npm start
```

### 5. Start the frontend

Open another terminal:

```bash
cd Frontend
npm run dev
```

### 6. Start the dashboard

Open another terminal:

```bash
cd dashboard
npm run dev
```

The frontend, dashboard, and backend can now run locally in separate terminals.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/signup` | Register a new user |
| POST | `/login` | Authenticate a user |
| GET | `/auth/status` | Check authentication status |
| GET | `/holdings` | Fetch holdings |
| GET | `/positions` | Fetch positions |
| GET | `/Orders` | Fetch orders |
| POST | `/newOrder` | Create a new order |

---

## 🌐 Deployment

The project uses separate deployment services for the frontend and backend:

- **Frontend + Dashboard:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The frontend and dashboard are served under the same Vercel domain. API requests are forwarded to the Render backend through Vercel rewrites.

---

## 📚 What I Learned

While building this project, I gained practical experience with:

- Building full-stack applications using the MERN stack.
- Connecting React applications with Express REST APIs.
- Implementing authentication using Passport.js.
- Understanding cookies, sessions, CORS, and credential-based requests.
- Managing application state in React.
- Working with MongoDB and Mongoose.
- Deploying frontend and backend applications.
- Handling communication between separately deployed services.

---

## ⚠️ Disclaimer

This project is an educational clone inspired by Zerodha's user interface and functionality. It is not affiliated with or endorsed by Zerodha.

It is not a real brokerage platform and should not be used for actual financial transactions or investment decisions.

---

## 👨‍💻 Author

**Vishal Maurya**

- GitHub: [@codeWith-Vishal56](https://github.com/codeWith-Vishal56)
- LinkedIn: [Vishal Maurya](https://www.linkedin.com/in/vishalmaurya56/)

