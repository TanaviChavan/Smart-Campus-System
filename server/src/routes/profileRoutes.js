import express from "express";
import verifyToken from "../middleware/verifyToken.js";
import { getProfile, updateProfile } from "../controllers/profileController.js";

const router = express.Router();

// GET /api/profile -> plain user object (not wrapped) to match frontend
router.get("/", verifyToken, async (req, res) => {
  try {
    const user = await getProfileDirect(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching profile" });
  }
});

// PUT /api/profile -> update profile
router.put("/", verifyToken, updateProfile);

export default router;

// helper to call controller and return plain json (keeps your controller logic DRY)
async function getProfileDirect(req, res) {
  const result = await (async () => {
    // reuse getProfile but mirror its shape
    try {
      const response = await _getProfileInner(req);
      return res.status(200).json(response);
    } catch (e) {
      throw e;
    }
  })();
  return result;
}

// this mirrors your controller but returns the object directly
import User from "../models/User.js";
async function _getProfileInner(req) {
  const user = await User.findById(req.user.id).select("-password");
  if (!user) throw new Error("User not found");
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar || "",
    role: user.role,
    createdAt: user.createdAt,
    lastLogin: user.lastLogin || null,
  };
}
