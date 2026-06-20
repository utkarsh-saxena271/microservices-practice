import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URI as unknown as string);
        console.log("Database Connected")
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

export default connectDB;