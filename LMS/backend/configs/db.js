import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL) // ✅ FIX
        console.log("✅ DB connected")
    } catch (error) {
        console.log("❌ DB error:", error.message) // ✅ real error dikhega
    }
}
export default connectDb