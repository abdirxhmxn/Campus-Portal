# Campus Portal - Teacher Grade Management System

A full-stack web application for managing student grades and information. Built with Node.js, Express, MongoDB, and Passport.js authentication.

## Features

- **User Authentication**: Secure login and signup with role-based access (Teacher, Student, Parent)
- **Grade Management**: Add, edit, and delete student records
- **Real-time Updates**: Dynamic grade tracking with midterm, final, and average scores
- **Responsive Design**: Clean, modern interface that works on all devices

## Demo

🔗 **[Live Demo](https://campus-portal-pirp.onrender.com)**

## Screenshots

### Landing Page
![Landing Page](public/img/img/home.png)

### Teacher Dashboard
![Teacher Dashboard](public/img/img/profile.png)

### Login Page
![Login](public/img/img/login.png)

### Signup Page
![Login](public/img/img/signup.png)
## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: Passport.js with local strategy
- **Templating**: EJS
- **Styling**: Custom CSS with Bootstrap
- **Password Security**: bcrypt

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/campus-portal.git
   cd campus-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure the database**
   - Update `config/database.js` with your MongoDB connection string

4. **Start the server**
   ```bash
   npm start
   ```
   Or for development with auto-restart:
   ```bash
   npm run go
   ```

5. **Open your browser**
   - Navigate to `http://localhost:8080`

## Usage

### Teacher Dashboard
- **Add Students**: Fill in student information including name, subject, and grades
- **Edit Students**: Select a student from the dropdown to update their information
- **Remove Students**: Click the trash icon to delete a student record
- **View Grades**: All student records are displayed in an organized table

### User Roles
- **Teacher**: Full access to grade management
- **Student**: View grades and profile information
- **Parent**: View child's academic progress

## Project Structure

```
campus-portal/
├── app/
│   ├── models/
│   │   ├── students.js      # Student schema
│   │   └── user.js           # User schema
│   └── routes.js             # Application routes
├── config/
│   ├── database.js           # MongoDB configuration
│   └── passport.js           # Authentication strategies
├── public/
│   ├── edit.js               # Edit functionality
│   ├── main.js               # Delete functionality
│   └── style.css             # Custom styles
├── views/
│   ├── index.ejs             # Landing page
│   ├── login.ejs             # Login page
│   ├── signup.ejs            # Signup page
│   └── profile.ejs           # Teacher dashboard
├── package.json
└── server.js                 # Main server file
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Landing page |
| GET | `/profile` | Teacher dashboard (protected) |
| GET | `/login` | Login page |
| POST | `/login` | Authenticate user |
| GET | `/signup` | Signup page |
| POST | `/signup` | Register new user |
| POST | `/student` | Add new student |
| PUT | `/studentEdit` | Update student information |
| DELETE | `/remove` | Delete student record |
| GET | `/logout` | Logout user |

## Environment Variables

Create a `.env` file in the root directory (optional):

```env
PORT=8080
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
```

## Dependencies

- express: ^4.16.4
- mongoose: ^5.12.1
- passport: ~0.3.2
- passport-local: ~1.0.0
- bcrypt-nodejs: ^0.0.3
- ejs: ~2.5.2
- express-session: ^1.15.6
- connect-flash: ~0.1.1
- body-parser: ^1.18.3
- method-override: ~2.3.6

## Security Features

- Password hashing with bcrypt
- Session management with express-session
- Protected routes with authentication middleware
- Input validation and sanitization

## Future Enhancements

- [ ] Email notifications for grade updates
- [ ] Export grades to PDF/CSV
- [ ] Advanced analytics and reporting
- [ ] Parent portal for viewing child's grades
- [ ] Assignment submission system
- [ ] Multi-language support

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/improvement`)
3. Make your changes
4. Commit your changes (`git commit -am 'Add new feature'`)
5. Push to the branch (`git push origin feature/improvement`)
6. Create a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
