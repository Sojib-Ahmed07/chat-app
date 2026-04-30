import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { User } from "../models/user.model.js";
import fs from "fs";

const registerUser = async (req, res) => {
    try {
        const { uid, username, email } = req.body;

        // 1. Validation - check if fields are empty
        if ([uid, username, email].some((field) => field?.trim() === "")) {
            if (req.file) fs.unlinkSync(req.file.path);
            return res.status(400).json({ message: "All fields are required" });
        }

        // 2. Check if user already exists in MongoDB (UID or Email)
        const existedUser = await User.findOne({
            $or: [{ uid }, { email }]
        });

        if (existedUser) {
            // Clean up the uploaded file if user exists to save local space
            if (req.file) fs.unlinkSync(req.file.path);
            return res.status(409).json({ message: "User with this email or UID already exists" });
        }

        // 3. Handle Avatar File
        const avatarLocalPath = req.file?.path;
        if (!avatarLocalPath) {
            return res.status(400).json({ message: "Avatar file is required" });
        }

        // 4. Upload to Cloudinary
        const avatar = await uploadOnCloudinary(avatarLocalPath);
        if (!avatar) {
            return res.status(400).json({ message: "Error while uploading avatar to Cloud" });
        }

        // 5. Create user in DB
        const user = await User.create({
            uid,
            username: username.toLowerCase(),
            email,
            avatar: avatar.url
        });

        // 6. Send clean response
        // We fetch the created user without the __v field for a cleaner API
        const createdUser = await User.findById(user._id).select("-__v");

        if (!createdUser) {
            return res.status(500).json({ message: "Something went wrong while registering the user" });
        }

        return res.status(201).json({
            success: true,
            message: "User registered successfully!",
            user: createdUser
        });

    } catch (error) {
        // Cleanup local file if an error occurs mid-process
        if (req.file) fs.unlinkSync(req.file.path);
        
        console.error("Registration Controller Error:", error);
        return res.status(500).json({ 
            success: false,
            message: error.message || "Internal Server Error" 
        });
    }
};

export { registerUser };