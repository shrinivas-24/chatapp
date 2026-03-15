import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import createTokenandSaveCookie from "../jwt/generateToken.js"

export const signup = async (req, res) => {
    try {
        const { fullname, email, password, confirmpassword } = req.body;
        if (password !== confirmpassword) {
            return res.status(400).json({ error: "Passwords do not match" })
        }
        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ error: "User already exists" })

        }

        // ✅ HASH PASSWORD HERE
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await new User({
            fullname,
            email,
            password: hashedPassword
        })
        await newUser.save();
        if (newUser) {
            createTokenandSaveCookie(newUser._id, res)
            return res.status(201).json({ message: "User created successfully ", user:{

                _id:newUser._id,
                fullname:newUser.fullname,
                email:newUser.email
            } ,
        });
        }


    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: "Internal server error" })

    }

};

export const login = async (req, res) => {

    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email })
        const isMatch = await bcrypt.compare(password, user.password)


        if (!user || !isMatch) {
            return res.status(400).json({ error: "Invalid  user credential" })

        }
        createTokenandSaveCookie(user._id, res);
        return res.status(201).json({
            message: "User log in successfully"
            , user: {
                _id: user.id,
                fullname: user.fullname,
                email: user.email

            }
        })


    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: "Internal server error" })

    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie("jwt");
        return res.status(201).json({ message: "User Logout successfully" })


    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: "Internal server error" })

    }

}

export const allUsers=async (req,res) => {
    try {
        const logedInUser =req.user._id;  // not showing loged in user
        // console.log("Logged-in user ID:", req.user._id);
        const filteredUsers= await User.find({_id:{$ne:logedInUser}}).select("-password") // not including password
        // console.log("Excluded user:", req.user.fullname, req.user._id);
        res.status(201).json(
            filteredUsers // sending all users data
        )
    } catch (error) {
        console.log("Error in all users is "+error)
        
    }
    
}