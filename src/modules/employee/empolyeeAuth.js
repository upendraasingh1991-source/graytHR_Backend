import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../../models/userModel.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, role,employeeId,phoneNo,companyEmail,address } = req.body;
    const user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "Already register" });
    const newUser = await User.create({ name, email, password, role});
    res.json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });
     const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid password" });
    if (user?.isDelete) return res.status(400).json({ message: "You dont have access" });


   

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token,role: user.role });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const profile = async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json(user);
};
