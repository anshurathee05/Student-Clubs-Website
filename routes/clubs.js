const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const ClubMembership = require('../models/ClubMembership');

// GET all clubs from JSON file
router.get('/', async (req, res) => {
    try {
        const clubsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../clubs-data.json'), 'utf8'));
        res.json(clubsData);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET single club by ID
router.get('/:id', async (req, res) => {
    try {
        const clubsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../clubs-data.json'), 'utf8'));
        const club = clubsData.clubs.find(c => c.id === parseInt(req.params.id));
        
        if (!club) {
            return res.status(404).json({ error: 'Club not found' });
        }

        // Get member count from database (handle MongoDB connection errors)
        let memberCount = club.members || 0; // Default to original member count
        try {
            if (mongoose.connection.readyState === 1) { // Check if MongoDB is connected
                memberCount = await ClubMembership.countDocuments({ 
                    clubId: club.id, 
                    status: 'active' 
                });
            }
        } catch (dbError) {
            console.log('Database error (using default member count):', dbError.message);
        }

        res.json({ ...club, members: memberCount });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET club members
router.get('/:id/members', async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.json([]); // Return empty array if MongoDB not connected
        }
        const memberships = await ClubMembership.find({ 
            clubId: parseInt(req.params.id),
            status: 'active'
        }).populate('studentId', 'firstName lastName email studentId course year profileImage');

        res.json(memberships);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;

