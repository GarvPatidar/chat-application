import mongoose from "mongoose";
const messageschema = new mongoose.Schema({
    senderId :{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
       RecieverId :{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
    text:{
        type:String,
    },
    image : {
        type:String,
    },
    seen:{
        type:Boolean,
        default:false
    },

},
    { timestamps: true }

);

const Message = mongoose.model("user", messageschema);
export default Message;