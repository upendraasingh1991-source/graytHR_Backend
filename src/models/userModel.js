import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
    email: { type: String, unique: true, required: true, lowercase: true, index: true },
    password: { type: String, required: true },
    name : { type: String },
    profilePic: {type:String},
    role: { type: String, enum: ['employee', 'hr', 'admin'], default: 'employee', index: true },
    lastLoginAt: { type: Date },
    isDelete:{type:Boolean, default:false}
}, { timestamps: true, versionKey:false });

userSchema.pre('save', async function hash(next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

userSchema.methods.comparePassword = function (plain) {
    return bcrypt.compare(plain, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;