const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Role = require("../models/Role");


exports.register = async (req, res) => {
  const { name, email, password , role } = req.body;

//   const role = await Role.findOne({ name: "user" });
//   if (!role) {
//     return res.status(400).json({ message: "Default role not found" });
//   }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role
  });

  res.status(201).json({ message: "User registered successfully" });
};



// exports.login = async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email }).populate({
//     path: "role",
//     populate: { path: "permissions" }
//   });

//   if (!user) return res.status(401).json({ message: "Invalid credentials" });

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

//   const token = jwt.sign(
//     { id: user._id },
//     process.env.JWT_SECRET,
//     { expiresIn: "1d" }
//   );

//   res.json({
//     token,
//     user: {
//       id: user._id,
//       name: user.name,
//       permissions: user.role.permissions.map(p => p.name)
//     }
//   });
// };


exports.login = async (req, res) => {
  try {
    console.log("LOGIN API HIT");

    const { email, password } = req.body;

    const user = await User.findOne({ email })
      .populate({
        path: "role",
        populate: { path: "permissions" },
      });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        permissions: user.role.permissions.map(p => p.name),
      },
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return res.status(500).json({ message: err.message });
  }
};

