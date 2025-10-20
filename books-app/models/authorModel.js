
import mongoose from "mongoose";


let authorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            required: [true,"Name is required"],
            minlength: [2, "Author name must be at least 2 characters long"]
        },
        birthYear: {
            type: Number
        },
        nationality: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true
    }
)
authorSchema.index({ name: 1 });

export default mongoose.model("Author",authorSchema)