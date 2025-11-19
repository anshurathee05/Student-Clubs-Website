const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Student = require('../models/Student');
const ClubMembership = require('../models/ClubMembership');
const bcrypt = require('bcryptjs');

// GET all students
router.get('/', async (req, res) => {
    try {
        // Check if MongoDB is connected
        if (mongoose.connection.readyState !== 1) {
            return res.json([]); // Return empty array if MongoDB not connected
        }
        const students = await Student.find().select('-password').sort({ createdAt: -1 });
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET single student by ID
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).select('-password');
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json(student);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET student with their club memberships
router.get('/:id/memberships', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).select('-password');
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        const memberships = await ClubMembership.find({ studentId: student._id, status: 'active' });
        res.json({ student, memberships });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST create new student (Sign Up)
router.post('/signup', async (req, res) => {
    try {
        // Check if MongoDB is connected
        if (mongoose.connection.readyState !== 1) {
            console.error('MongoDB connection state:', mongoose.connection.readyState);
            return res.status(503).json({ 
                error: 'Database connection unavailable. Please check your MongoDB Atlas connection string in the .env file.' 
            });
        }

        const { firstName, lastName, email, password, studentId, course, year, bio } = req.body;

        // Validate required fields
        if (!firstName || !lastName || !email || !password || !studentId || !course || !year) {
            return res.status(400).json({ error: 'All required fields must be filled' });
        }

        console.log('Attempting to create student:', { email, studentId });

        // Check if student already exists
        const existingStudent = await Student.findOne({ $or: [{ email }, { studentId }] });
        if (existingStudent) {
            return res.status(400).json({ error: 'Student with this email or student ID already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new student
        const student = new Student({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            studentId,
            course,
            year,
            bio: bio || ''
        });

        await student.save();
        console.log('Student created successfully:', student._id);
        console.log('Student saved to database:', mongoose.connection.db.databaseName);
        console.log('Student data:', {
            _id: student._id,
            firstName: student.firstName,
            lastName: student.lastName,
            email: student.email,
            studentId: student.studentId
        });
        
        // Return student without password
        const studentResponse = student.toObject();
        delete studentResponse.password;

        res.status(201).json({ message: 'Student created successfully', student: studentResponse });
    } catch (error) {
        console.error('Error creating student:', error);
        res.status(400).json({ error: error.message || 'Error creating student account' });
    }
});

// POST login (simplified - in production use JWT)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const student = await Student.findOne({ email });
        
        if (!student) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, student.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const studentResponse = student.toObject();
        delete studentResponse.password;

        res.json({ message: 'Login successful', student: studentResponse });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT update student
router.put('/:id', async (req, res) => {
    try {
        const updates = req.body;
        delete updates.password; // Don't allow password updates through this route
        delete updates.email; // Don't allow email changes
        delete updates.studentId; // Don't allow student ID changes

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { ...updates, updatedAt: Date.now() },
            { new: true, runValidators: true }
        ).select('-password');

        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }

        res.json({ message: 'Student updated successfully', student });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE student
router.delete('/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }

        // Also delete all memberships
        await ClubMembership.deleteMany({ studentId: student._id });

        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;

