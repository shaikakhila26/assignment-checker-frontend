# 🎓 Gradient – AI-Powered Assignment Evaluation Platform

Gradient is a modern AI-powered assignment evaluation and classroom management platform that simplifies classroom management, assignment submissions, AI-assisted grading, plagiarism detection, and performance tracking for both teachers and students.

Built with React, Vite, and Tailwind CSS, the platform provides an intuitive and responsive interface for managing academic workflows efficiently.

---

## 🔗 Project Links

- 🌐 Live Demo: https://assignment-checker-frontend.vercel.app/
- 🎨 Frontend Repository: https://github.com/shaikakhila26/assignment-checker-frontend
- ⚙️ Backend Repository: https://github.com/shaikakhila26/assignment-checker-backend

  
## 🚀 Features

### 👨‍🏫 Teacher Features

- Create and manage classrooms
- Generate unique classroom join codes
- Create assignments with deadlines
- Add questions and model answers
- Review student submissions
- AI-powered semantic answer evaluation
- Automated score generation based on model answers
- Intelligent plagiarism detection
- Release results instantly or schedule publication
- Track classroom performance analytics
- Search and filter submissions

### 👨‍🎓 Student Features

- Join classrooms using invite codes
- Access classroom assignments
- Submit assignment responses
- Track submission status
- View evaluation results and feedback
- Monitor academic performance

### 📊 Analytics Dashboard

- Total assignments overview
- Submission statistics
- Student performance metrics
- Assignment completion tracking
- Interactive charts and visualizations

### 🔔 Notifications

- Assignment updates
- Submission reminders
- Result release notifications

---

## 🛠️ Tech Stack

### Frontend

- React 19
- Vite
- React Router DOM
- Tailwind CSS
- Framer Motion
- Axios
- Recharts
- React Hot Toast
- React Icons

### Backend

- FastAPI
- Python
- JWT Authentication
- Supabase / Database
- AI Evaluation Engine
- REST APIs

### Development Tools

- Git & GitHub
- VS Code
- Postman

---

## 📂 Project Structure

```text
src/
│
├── assets/
│   ├── images
│   └── icons
│
├── components/
│   ├── common/
│   ├── dashboard/
│   └── layout/
│
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Profile.jsx
│   ├── TeacherDashboard.jsx
│   └── StudentDashboard.jsx
│
├── services/
│   └── api.js
│
├── context/
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/shaikakhila26/assignment-checker-frontend.git
cd assignment-checker-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory.

```env
VITE_API_URL=http://localhost:8000
```

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 🏗️ Build for Production

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## 🔗 Backend Integration

The frontend communicates with a backend REST API for:

- Authentication
- Classroom Management
- Assignment Creation
- Submission Handling
- AI Evaluation
- Plagiarism Detection
- Result Management
- Notifications

API configurations are located in:

```text
src/services/api.js
```

---

## 🎯 Workflow

### Teacher Workflow

1. Login/Register
2. Create Classroom
3. Share Join Code
4. Create Assignment
5. Add Model Answers
6. Receive Student Submissions
7. Run AI Evaluation
8. Check Plagiarism
9. Publish Results

### Student Workflow

1. Login/Register
2. Join Classroom
3. View Assignments
4. Submit Responses
5. Receive Feedback
6. View Results

---

## 🌟 Key Highlights

- AI-Powered Assignment Evaluation
- Automated Grading Assistance
- Classroom Management System
- Plagiarism Detection
- Interactive Analytics Dashboard
- Responsive UI Design
- Modern User Experience
- Scalable Architecture

---

## 💡 What Makes Gradient Unique?

- AI-powered semantic answer evaluation
- Automated grading based on model answers
- Intelligent plagiarism detection
- Role-based authentication for teachers and students
- Classroom-based assignment management
- Real-time analytics and performance tracking
- Responsive and modern user interface

---

## 🚀 Future Enhancements

- PDF Assignment Uploads
- OCR-Based Evaluation
- AI Feedback Generation
- Rubric-Based Grading
- Email Notifications
- Dark Mode
- LMS Integration
- Multi-Institution Support

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add feature"
```

4. Push to your branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Shaik Akhila**

GitHub: https://github.com/shaikakhila26

LinkedIn: https://www.linkedin.com/in/akhila-shaik-8100b2344/

Email: [akhilashaik2605@gmail.com](mailto:akhilashaik2605@gmail.com)

---

⭐ If you found this project useful, consider giving it a star on GitHub.
