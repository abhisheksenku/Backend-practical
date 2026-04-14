import mongoose, { Schema } from "mongoose";
import toJSON from "./plugins/toJSON.plugin";

const friendSchema = new Schema({
    senderId:{
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User"

    },
    receiverId:{
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    status:{
        type: String,
        default: "pending",
        enum: ["pending", "accepted", "rejected"],
    },
},{timestamps: true})
friendSchema.plugin(toJSON)

export const Friend = mongoose.model("Friend", friendSchema)