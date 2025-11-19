const mongoose = require('mongoose');

const clubMembershipSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    clubId: {
        type: Number,
        required: true
    },
    clubName: {
        type: String,
        required: true
    },
    joinedDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    },
    role: {
        type: String,
        enum: ['member', 'executive', 'president'],
        default: 'member'
    }
}, {
    timestamps: true
});

// Ensure a student can only join a club once
clubMembershipSchema.index({ studentId: 1, clubId: 1 }, { unique: true });

module.exports = mongoose.model('ClubMembership', clubMembershipSchema);

