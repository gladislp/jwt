import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// REGISTER (CREATE)
export const register = async (req, res) => {
  const { username, password, fullname } = req.body;

  if (!username || !password || !fullname)
    return res.status(400).json({ message: "Data wajib diisi" });

  const existing = await User.findOne({ username });
  if (existing)
    return res.status(409).json({ message: "Username sudah digunakan" });

  const hashed = await bcrypt.hash(password, 10);

  await User.create({
    username,
    password: hashed,
    fullname
  });

  res.json({ message: "Registrasi berhasil" });
};

// LOGIN
export const login = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user)
    return res.status(401).json({ message: "User tidak ditemukan" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid)
    return res.status(401).json({ message: "Password salah" });

  const token = generateToken(user);

  res.json({
    message: "Login berhasil",
    accessToken: token
  });
};

// READ PROFILE
export const getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  res.json({
    message: "Data profile",
    data: user
  });
};

// UPDATE PROFILE
export const updateProfile = async (req, res) => {
  const { fullname } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { fullname },
    { new: true }
  ).select("-password");

  res.json({
    message: "Profile berhasil diupdate",
    data: user
  });
};

// DELETE ACCOUNT
export const deleteAccount = async (req, res) => {
  await User.findByIdAndDelete(req.user.id);

  res.json({ message: "Akun berhasil dihapus" });
};


// import bcrypt from "bcryptjs";
// import generateToken from "../utils/generateToken.js";

// let users = [];
// let activeTokens = [];

// // register
// export const register = async (req, res) => {
//   const { username, password } = req.body;

//   if (!username || !password)
//     return res.status(400).json({ message: "Username & password wajib" });

//   const existing = users.find(u => u.username === username);
//   if (existing)
//     return res.status(409).json({ message: "Username sudah ada" });

//   const hashed = await bcrypt.hash(password, 10);

//   const newUser = {
//     id: Date.now().toString(),
//     username,
//     passwordHash: hashed,
//   };

//   users.push(newUser);

//   res.json({ message: "Registrasi berhasil" });
// };

// // login
// export const login = async (req, res) => {
//   const { username, password } = req.body;

//   const user = users.find(u => u.username === username);
//   if (!user)
//     return res.status(401).json({ message: "User tidak ditemukan" });

//   const validPass = await bcrypt.compare(password, user.passwordHash);
//   if (!validPass)
//     return res.status(401).json({ message: "Password salah" });

//   const token = generateToken(user);
//   activeTokens.push(token);

//   res.json({
//     message: "Login berhasil",
//     accessToken: token
//   });
// };

// // logout
// export const logout = (req, res) => {
//   const { token } = req.body;

//   activeTokens = activeTokens.filter(t => t !== token);

//   res.json({ message: "Logout berhasil" });
// };

// // profile
// export const profile = (req, res) => {
//   res.json({
//     message: "Token valid",
//     user: req.user
//   });
// };