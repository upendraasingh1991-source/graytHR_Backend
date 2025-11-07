import mongoose from 'mongoose';


const leaveSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: { type: String, enum: ['Sick', 'Casual', 'Earned'], required: true },
    fromDate: { type: Date, required: true },
    toDate: { type: Date, required: true },
    reason: String,
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Cancelled'], default: 'Pending', index: true },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });


const Leave = mongoose.model('Leave', leaveSchema);
export default Leave;