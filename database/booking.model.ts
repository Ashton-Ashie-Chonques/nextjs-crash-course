import mongoose, { Model, Schema, Types } from "mongoose";
import { Event } from "./event.model";

interface BookingFields {
    eventId: Types.ObjectId;
    slug: string;
    email: string;
    createdAt?: Date;
    updatedAt?: Date;
}

const bookingSchema = new Schema<BookingFields>(
    {
        eventId: {
            type: Schema.Types.ObjectId,
            ref: "Event",
            required: [true, 'Event ID is required'],
        },
        slug: {
            type: String,
            required: [true, 'Slug is required'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            trim: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email must be valid"],
        },
    },
    { timestamps: true },
);

bookingSchema.index({ eventId: 1 });

bookingSchema.pre("save", async function () {
    // Check the referenced event before persisting a booking.
    const eventExists = await Event.exists({ _id: this.eventId });

    if (!eventExists) {
        throw new Error(`Event ${this.eventId.toString()} does not exist`);
    }
});

export const Booking = (mongoose.models.Booking as Model<BookingFields> | undefined)
    ?? mongoose.model<BookingFields>("Booking", bookingSchema);