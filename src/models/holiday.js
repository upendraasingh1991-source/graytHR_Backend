import mongoose from 'mongoose';


const holidaySchema = new mongoose.Schema({
    date: { type: Date, required: true },
    name: { type: String, required: true },
    type: { type: String, enum: ['public', 'company', 'optional'], default: 'company' },
    location: String
}, { timestamps: true });


holidaySchema.index({ date: 1, location: 1 }, { unique: true });


const Holiday = mongoose.model('Holiday', holidaySchema);
export default Holiday;