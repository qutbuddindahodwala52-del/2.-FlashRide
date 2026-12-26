# 🚗 FlashRide – Your Ride. Your Price.

FlashRide is a full-stack MERN ride-booking platform that connects passengers with drivers through a flexible fare-bidding system.

Passengers can book rides by entering pickup and destination details, while drivers can view available rides and submit their own fare offers. Passengers can compare offers and accept the one that suits them.

## ✨ Features

### 👤 Passenger
- User registration and login
- Secure JWT authentication
- Book a ride with pickup and destination details
- View personal ride bookings
- Receive and compare driver fare offers
- Accept a driver's offer
- Cancel pending rides
- View ride history and completed rides

### 🚕 Driver
- Driver registration and login
- View available ride requests
- Submit custom fare offers
- Manage submitted offers
- View accepted rides
- Complete accepted rides
- Track completed rides

### 🔐 Authentication & Security
- JWT-based authentication
- Password hashing using bcryptjs
- Protected routes
- Role-based access for passengers and drivers
- Environment variables for sensitive configuration

### 📱 User Interface
- Responsive design
- Mobile-friendly navigation
- Separate passenger and driver dashboards
- Modern and user-friendly interface

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- CSS
- Framer Motion
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

**Tools & Deployment**
- Git & GitHub
- Postman
- MongoDB Atlas
- Render
- Vercel

## 📂 Project Structure

```text
FlashRide/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── ...
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── .gitignore
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/qutbuddindahodwala52-del/2.-FlashRide.git
cd 2.-FlashRide
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend will run on the local Vite development URL shown in your terminal.

## 🔗 API Routes

| Module | Base Route |
|---|---|
| Authentication | `/api/auth` |
| Rides | `/api/rides` |
| Offers | `/api/offers` |

## 🔄 How FlashRide Works

1. A passenger registers or logs in.
2. The passenger creates a ride request.
3. Available drivers view the ride.
4. Drivers submit their fare offers.
5. The passenger reviews and accepts an offer.
6. The accepted driver completes the ride.
7. The passenger can view the ride in their history.

## 🔒 Environment Variables

Never upload your `.env` file or expose database credentials and JWT secrets on GitHub.

## 👨‍💻 Developer

**Qutbuddin Dahodwala**

- GitHub: [qutbuddindahodwala52-del](https://github.com/qutbuddindahodwala52-del)
- Project Repository: [FlashRide](https://github.com/qutbuddindahodwala52-del/2.-FlashRide)

---

⭐ If you find this project interesting, feel free to explore the repository!

**FlashRide – Your Ride. Your Price.**