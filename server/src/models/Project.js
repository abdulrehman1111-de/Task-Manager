import mongoose from "mongoose";

const projectSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    assignedUsers: [
        {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
    ]
    },
    {
        timestamps: true
    }
)

const projectModel = mongoose.model("Project", projectSchema)
export default projectModel