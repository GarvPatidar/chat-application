//sign up new useer
import bcrypt from "bcryptjs"
import cloudinary from "../lib/cloudnary.js";
import User from "../models/User.js"
import { generateToken } from "../lib/utils.js";
export const signup = async (req, res) => {
    const { fullName, email, password, bio } = req.body;
    try {
        if (!fullName || !email || !password || !bio) {
            return res.jason({ sucess: false, message: "Missing Details" })
        }
        const user = await User.findOne({ email });
        if (user) {
            return res.json({ sucess: false, message: "Acount Already exixts " })
        }
        const salt = await bcrypt.genSalt(10);
        const hashedpassword = await bcrypt.hash(password, salt);///we are not store the original password by saading some salt

        const newuser = await User.create({
            fullName, email, password: hashedpassword, bio
        });

        const token = generateToken(newuser._id)
        res.json({ sucess: true, userData: newuser, token, message: "Account Created Succesfully " })
    }
    catch (error) {

        res.json({ sucess: false, message: error.message })
    }
}



//controllers to login a user 
export const login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        const userData= await User.findOne({email})
       const ispasswordcoreect= await bcrypt.compare(password,userData.password);//process me login dat and user.data me actual data of the suer in db

       if(!ispasswordcoreect){
        return res.json({sucess:false,message:"Invalid Credentials"});
       }

        const token = generateToken(userData._id)
        res.json({ sucess: true, userData, token, message: "Login Succesful " })

    }
    catch(error){
          console.log(error.message);
          res.json({ sucess: false, message: error.message })

    }
}

//Controller to check if user is authenticated
   export const checkAuth=(req,res)=>{
    res.json({sucess:true,user:req.user});
   }

   //controllers to update user profile details

   export const updateProfile=async(req,res)=>{
    try{
      const{profilePic,bio,fullName}=res.body;
      const userId=req.user._id;
      let updateduser;
      if(!profilePic){
       updateduser= await User.findByIdAndUpdate(userId,{bio,fullName},{new:true})
      }
      else{
        const upload=await cloudinary.uploader.upload(profilePic);
        updateduser=await User.findByIdAndUpdate(userId,{profilePic:upload.secure_url,bio,fullName},{new:true});

      }
      res.json({sucess:true,user:updateduser})

    }
    catch(error){
    console.log(error.message);
    res.json({success:false,message:error.message});
    }
   }