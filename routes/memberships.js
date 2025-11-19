const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const ClubMembership = require('../models/ClubMembership');
const Student = require('../models/Student');
const fs = require('fs');
const path = require('path');

// GET all memberships
router.get('/', async (req, res) => {
    try {
        const memberships = await ClubMembership.find()
            .populate('studentId', 'firstName lastName email studentId course year profileImage')
            .sort({ joinedDate: -1 });
        res.json(memberships);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET memberships for a specific student
router.get('/student/:studentId', async (req, res) => {
    try {
        const memberships = await ClubMembership.find({ 
            studentId: req.params.studentId,
            status: 'active'
        }).sort({ joinedDate: -1 });
        res.json(memberships);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET memberships for a specific club
router.get('/club/:clubId', async (req, res) => {
    try {
        const memberships = await ClubMembership.find({ 
            clubId: parseInt(req.params.clubId),
            status: 'active'
        }).populate('studentId', 'firstName lastName email studentId course year profileImage')
          .sort({ joinedDate: -1 });
        res.json(memberships);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST join a club (Create membership)
router.post('/', async (req, res) => {
    try {
        // Check if MongoDB is connected
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({ error: 'Database connection unavailable. Please start MongoDB or check connection settings.' });
        }

        const { studentId, clubId } = req.body;

        // Validate student exists
        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }

        // Get club name from JSON file
        const clubsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../clubs-data.json'), 'utf8'));
        const club = clubsData.clubs.find(c => c.id === parseInt(clubId));
        if (!club) {
            return res.status(404).json({ error: 'Club not found' });
        }

        // Check if already a member
        const existingMembership = await ClubMembership.findOne({ studentId, clubId: parseInt(clubId) });
        if (existingMembership) {
            if (existingMembership.status === 'active') {
                return res.status(400).json({ error: 'Already a member of this club' });
            } else {
                // Reactivate membership
                existingMembership.status = 'active';
                existingMembership.joinedDate = Date.now();
                await existingMembership.save();
                return res.json({ message: 'Membership reactivated', membership: existingMembership });
            }
        }

        // Create new membership
        const membership = new ClubMembership({
            studentId,
            clubId: parseInt(clubId),
            clubName: club.title
        });

        await membership.save();
        await membership.populate('studentId', 'firstName lastName email studentId course year profileImage');

        console.log('Membership created successfully:', {
            studentId: student._id,
            clubId: membership.clubId,
            clubName: membership.clubName
        });

        res.status(201).json({ message: 'Successfully joined club', membership });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// PUT update membership (e.g., change role)
router.put('/:id', async (req, res) => {
    try {
        const { role, status } = req.body;
        const updates = {};
        
        if (role) updates.role = role;
        if (status) updates.status = status;

        const membership = await ClubMembership.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        ).populate('studentId', 'firstName lastName email studentId course year profileImage');

        if (!membership) {
            return res.status(404).json({ error: 'Membership not found' });
        }

        res.json({ message: 'Membership updated successfully', membership });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE leave a club
router.delete('/:id', async (req, res) => {
    try {
        const membership = await ClubMembership.findByIdAndDelete(req.params.id);
        if (!membership) {
            return res.status(404).json({ error: 'Membership not found' });
        }

        res.json({ message: 'Left club successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;

