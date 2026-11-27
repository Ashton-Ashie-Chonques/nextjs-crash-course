import mongoose from "mongoose";

type MongooseCache = {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
};

declare global {
    var mongooseCache: MongooseCache | undefined;
}

// Keep the connection promise across hot reloads to avoid opening duplicates in development.
const cached = globalThis.mongooseCache ?? (globalThis.mongooseCache = { conn: null, promise: null });

const connectToDatabase = async (): Promise<typeof mongoose> => {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const uri = process.env.MONGODB_URI;

        if (!uri) {
            throw new Error("Please define the MONGODB_URI environment variable");
        }

        cached.promise = mongoose.connect(uri);
    }

    try {
        cached.conn = await cached.promise;
    } catch (error) {
        // Allow a later call to retry after a failed connection attempt.
        cached.promise = null;
        throw error;
    }

    return cached.conn;
};

export default connectToDatabase;