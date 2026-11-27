import mongoose, { Model, Schema } from "mongoose";

interface EventFields {
    title: string;
    slug?: string;
    description: string;
    overview: string;
    image: string;
    venue: string;
    location: string;
    date: string;
    time: string;
    mode: string;
    audience: string;
    agenda: string[];
    organizer: string;
    tags: string[];
    createdAt?: Date;
    updatedAt?: Date;
}

const eventSchema = new Schema<EventFields>(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [100, 'Title cannot exceed 100 characters'],
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
            trim: true,
            maxlength: [1000, 'Description cannot exceed 1000 characters'],
        },
        overview: {
            type: String,
            required: [true, 'Overview is required'],
            trim: true,
            maxlength: [500, 'Overview cannot exceed 500 characters'],
        },
        image: {
            type: String,
            required: [true, 'Image URL is required'],
            trim: true
        },
        venue: {
            type: String,
            required: [true, 'Venue is required'],
            trim: true
        },
        location: {
            type: String,
            required: [true, 'Location is required'],
            trim: true
        },
        date: {
            type: String,
            required: [true, 'Date is required'],
        },
        time: {
            type: String,
            required: [true, 'Time is required'],
        },
        mode: {
            type: String,
            required: [true, 'Mode is required'],
            enum: {
                values: ['online', 'offline', 'hybrid'],
                message: 'Mode must be either online, offline, or hybrid',
            }
        },
        audience: {
            type: String,
            required: [true, 'Audience is required'],
            trim: true
        },
        agenda: {
            type: [String],
            required: [true, 'Agenda is required'],
            validate: {
                validator: (items: string[]) => items.length > 0 && items.every((item) => item.trim().length > 0),
                message: 'At least one agenda item is required',
            },
        },
        organizer: {
            type: String,
            required: [true, 'Organizer is required'],
            trim: true
        },
        tags: {
            type: [String],
            required: [true, 'Tags are required'],
            validate: {
                validator: (items: string[]) => items.length > 0 && items.every((item) => item.trim().length > 0),
                message: "At least one tag is required",
            },
        },
    },
    {
        timestamps: true
    },
);

// Convert supported clock times to 24-hour HH:mm notation.
const normalizeClockTime = (value: string): string => {
    const match = /^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?$/i.exec(value.trim());

    if (!match) {
        throw new Error(`Invalid event time: ${value}`);
    }

    let hours = Number(match[1]);
    const minutes = Number(match[2] ?? "0");
    const meridiem = match[3]?.toUpperCase();

    if (minutes > 59 || (meridiem ? hours < 1 || hours > 12 : hours > 23)) {
        throw new Error(`Invalid event time: ${value}`);
    }

    if (meridiem === "AM" && hours === 12) hours = 0;
    if (meridiem === "PM" && hours !== 12) hours += 12;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

const normalizeTime = (value: string): string => {
    const parts = value.split(/\s*(?:-|–|—|\bto\b)\s*/i);

    if (parts.length > 2 || parts.some((part) => part.length === 0)) {
        throw new Error(`Invalid event time: ${value}`);
    }

    return parts.map(normalizeClockTime).join(" - ");
};

// Normalize date-only values to ISO YYYY-MM-DD and reject invalid calendar dates.
const normalizeDate = (value: string): string => {
    const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    let parsedDate: Date;

    if (isoDate) {
        parsedDate = new Date(0);
        parsedDate.setUTCHours(0, 0, 0, 0);
        parsedDate.setUTCFullYear(Number(isoDate[1]), Number(isoDate[2]) - 1, Number(isoDate[3]));
        if (parsedDate.toISOString().slice(0, 10) !== value) {
            throw new Error(`Invalid event date: ${value}`);
        }
    } else {
        parsedDate = new Date(value);
        if (Number.isNaN(parsedDate.getTime())) {
            throw new Error(`Invalid event date: ${value}`);
        }
    }

    return parsedDate.toISOString().slice(0, 10);
};

eventSchema.index({ slug: 1 }, { unique: true });

eventSchema.pre("save", function () {
    if (this.isModified("title")) {
        // Regenerate the URL slug only when the title is new or has changed.
        const slug = this.title
            .normalize("NFKD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        if (!slug) {
            throw new Error("Event title must produce a non-empty slug");
        }

        this.slug = slug;
    }

    // Keep dates and event times in stable formats before they are persisted.
    this.date = normalizeDate(this.date);
    this.time = normalizeTime(this.time);
});

export const Event = (mongoose.models.Event as Model<EventFields> | undefined)
    ?? mongoose.model<EventFields>("Event", eventSchema);