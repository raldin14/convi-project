import mongoose from "mongoose";

const connectDB =async () => {

    const mongoURI = process.env.MONGO_URI ;
    try {
        const conn = await mongoose.connect(mongoURI as string);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("MongoDB connection feiled: ", error);
        process.exit(1);
    }
}

export default connectDB;