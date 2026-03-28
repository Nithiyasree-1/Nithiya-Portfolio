# 🌟 NITHIYASREE | AI & ML Developer Portfolio

Welcome to your professional portfolio! This website has been custom-built to showcase your skills, projects, and journey as an AI & ML developer. It features a modern, responsive design with a deep-theme aesthetic and smooth animations.

## 🚀 Key Features

- **Responsive Design**: Optimized for mobile, tablet, and desktop viewing.
- **Glassmorphism UI**: Uses modern translucent cards and containers with backdrop filters.
- **Smooth Animations**: Includes scroll-reveal effects, floating background elements, and animated skill bars.
- **Project Showcase**: Detailed cards for your core projects (Anemia Prediction, Fall Detection, etc.).
- **Interactive Elements**: Mobile-friendly hamburger menu, sticky navbar, and active section highlighting.
- **Contact Form**: Professional, functional (mocked) contact form with status feedback.
- **SEO Optimized**: Semantic HTML and meta tags for better search engine indexing.

## 📁 File Structure

- `index.html`: The core structure and content.
- `style.css`: All styling, layout, and animations.
- `script.js`: Navigation logic, scroll effects, and form handling (updated with real API calls).
- `backend/`: Node.js/Express backend files.
    - `server.js`: Express server setup and API endpoints.
    - `models/Contact.js`: Mongoose schema for MongoDB.
    - `.env`: API configuration and MongoDB connection string.

## ⚙️ Backend Setup (Node.js & MongoDB)

The portfolio now includes a functional backend to store contact form submissions in MongoDB.

### Prerequisites:
- **Node.js**: Installed on your system.
- **MongoDB**: Installed locally or use a cloud database like [MongoDB Atlas](https://www.mongodb.com/atlas).

### Steps to Run:
1. **Configure MongoDB**:
   - Open `backend/.env` and ensure `MONGO_URI` is set to your connection string.
2. **Install Dependencies**:
   - Open your terminal and navigate to the backend folder:
     ```bash
     cd backend
     npm install
     ```
3. **Start the Server**:
   ```bash
   npm start
   ```
   *The server will run on `http://localhost:5000`.*
4. **Test the Form**:
   - Fill out the "Get In Touch" form on your website.
   - You should see a "Message sent successfully!" notification.
   - The data will be saved in your MongoDB `portfolio_db` database.

## 💻 Tech Stack Used

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla ES6+), Lucide Icons.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (via Mongoose).
- **Other**: CORS, dotenv, body-parser.

---
Built with ❤️ for NITHIYASREE
