
import mongoose from "mongoose";

let bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            unique: true
        },
        author: {
            type: String,
            required: [true, "Author is required"],
            trim: true,
            minlength: [2, "Author name must be at least 2 characters long"]
        },
        genre: {
            type: String
        },
        yearPublished: {
            type: Number,
            validate: {
                validator: (value) => Number.isInteger(value) && value > 0,
                message: "Must be a valid number",
            }
        },
    },
    {
        timestamps: true
    }
)
bookSchema.index({ title: 1 });

export default mongoose.model("Book",bookSchema)