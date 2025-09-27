import responseHandler from "../../helper/index.js";
import User from "../../models/User.js";
import { verifyToken } from "../../services/firebaseAuth.js";
import bcrypt from "bcryptjs";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return responseHandler.badRequest(res, "User exists");

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    return responseHandler.ok(res, "Registered Successfully", user);
  } catch (err) {
    return responseHandler.serverError(res, err);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, idToken } = req.body;

    if (idToken) {
      const decoded = await verifyToken(idToken);
      let user = await User.findOne({ uid: decoded.uid });
      if (!user) {
        user = await User.create({
          uid: decoded.uid,
          email: decoded.email,
          name: decoded.name,
        });
      }
      return res.json({ success: true, user });
    }

    const user = await User.findOne({ email });
    if (!user) return responseHandler.unauthorized(res, "User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return responseHandler.unauthorized(res, "Invalid password");

    return responseHandler.ok(res, "Logged In Successfully", user);
  } catch (err) {
    return responseHandler.serverError(res, err);
  }
};
