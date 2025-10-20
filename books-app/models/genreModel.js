
import mongoose from "mongoose";


let genreSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true
        },
        description: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true
    }
)
genreSchema.index({ name: 1 });

export default mongoose.model("Genre",genreSchema)