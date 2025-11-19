# BMU University Clubs Management System

A full-stack web application for managing university clubs, student profiles, and club memberships.

## Features

- **Student Sign Up & Profiles**: Students can create accounts and their profiles are displayed on the home page
- **Club Management**: View all available clubs, their details, and join clubs
- **MongoDB Integration**: Full CRUD operations for students and club memberships
- **Template Engine**: Handlebars templates for header, footer, and navigation (no code duplication)
- **OOP Implementation**: Object-oriented JavaScript classes for clubs, events, students, and UI components
- **Interactive Features**: Search, filters, modals, and dynamic content loading

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Template Engine**: Handlebars (express-handlebars)
- **Development**: Nodemon for auto-restart

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up MongoDB Atlas:
   - See `MONGODB_SETUP.md` for detailed instructions
   - Create a cluster on MongoDB Atlas (free tier available)
   - Get your connection string from Atlas dashboard

3. Create `.env` file in the project root:
```
PORT=3000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/bmu-clubs?retryWrites=true&w=majority
```
   Replace `your-username`, `your-password`, and `cluster0.xxxxx` with your actual Atlas credentials.
   
   **Important:** URL encode special characters in your password (e.g., `@` → `%40`, `#` → `%23`)

4. Start the development server:
```bash
npm run dev
```

Or start the production server:
```bash
npm start
```

5. Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

```
├── server.js              # Express server setup
├── package.json           # Dependencies and scripts
├── models/                # MongoDB models
│   ├── Student.js        # Student model
│   └── ClubMembership.js # Club membership model
├── routes/                # API routes
│   ├── students.js       # Student CRUD operations
│   ├── clubs.js          # Club routes
│   └── memberships.js    # Membership CRUD operations
├── views/                 # Handlebars templates
│   ├── layouts/          # Layout templates
│   │   └── main.hbs
│   ├── partials/         # Reusable components
│   │   ├── header.hbs
│   │   └── footer.hbs
│   ├── home.hbs          # Home page
│   ├── signup.hbs        # Sign up page
│   └── events.hbs        # Events page
├── app.js                 # Frontend JavaScript (OOP classes)
├── styles.css             # All CSS styles
├── clubs-data.json        # Club data
└── events.json            # Events data
```

## API Endpoints

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get single student
- `POST /api/students/signup` - Create new student
- `POST /api/students/login` - Login student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Clubs
- `GET /api/clubs` - Get all clubs
- `GET /api/clubs/:id` - Get single club with member count
- `GET /api/clubs/:id/members` - Get club members

### Memberships
- `GET /api/memberships` - Get all memberships
- `GET /api/memberships/student/:studentId` - Get student's memberships
- `GET /api/memberships/club/:clubId` - Get club's memberships
- `POST /api/memberships` - Join a club (create membership)
- `PUT /api/memberships/:id` - Update membership
- `DELETE /api/memberships/:id` - Leave a club

## Usage

1. **Sign Up**: Navigate to `/signup` and create a student account
2. **View Students**: Student profiles appear on the home page
3. **Browse Clubs**: View all available clubs on the home page
4. **Join Clubs**: Click on a club card, then click "Join Club" button in the modal
5. **View Events**: Navigate to `/events` to see all upcoming events

## Requirements Met

✅ Clean, structured HTML & CSS with responsive design  
✅ Semantic HTML and organized CSS  
✅ Interactive JavaScript features on every page  
✅ JSON data-driven pages (Events, Clubs)  
✅ OOP concepts in JavaScript (Classes for Club, Event, Student, Modal, etc.)  
✅ Node.js & Express.js backend with proper routing  
✅ Nodemon for development  
✅ Handlebars templates for header, footer, navigation  
✅ MongoDB CRUD operations for students and club memberships  
✅ Website interactivity (search, filters, modals, dynamic content)

