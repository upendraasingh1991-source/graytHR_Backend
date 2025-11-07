const employeeSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    empCode: { type: String, unique: true, required: true },
    firstName: String,
    lastName: String,
    designation: String,
    department: String,
    managerUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    location: String,
    phone: String,
    joinDate: Date,
    status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });


const Employee = mongoose.model('Employee', employeeSchema);
export default Employee;