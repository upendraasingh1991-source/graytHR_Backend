import mongoose from 'mongoose';


const attendanceSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    workDate: { type: Date, required: true, index: true },
    punchInAt: { type: Date },
    punchOutAt: { type: Date },
    punchInSource: String,
    punchOutSource: String,
    totalMinutes: { type: Number },
    status: { type: String, enum: ['open', 'closed', 'auto_closed'], default: 'open' },
    ip: String,
    geo: { lat: Number, lon: Number }
}, { timestamps: true });


attendanceSchema.index({ userId: 1, workDate: 1 }, { unique: true });


const Attendance = mongoose.model('Attendance', attendanceSchema);
export default Attendance;