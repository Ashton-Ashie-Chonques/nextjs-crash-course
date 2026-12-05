import { Event } from "@/database/event.model";
import connectToDatabase from "@/lib/mongodb";
import {NextRequest, NextResponse} from "next/server";

type RouteParams = {
    params: Promise<{ slug: string }>;
};

export async function GET(req: NextRequest, { params }: RouteParams): Promise<NextResponse> {
    try {
        await connectToDatabase();

        const { slug } = await params;

        if (!slug || typeof slug !== "string" || slug.trim() === '') {
            return NextResponse.json({ message: "A valid event slug is required" }, { status: 400 });
        }

        const sanitizedSlug = slug.trim().toLowerCase();

        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(sanitizedSlug)) {
            return NextResponse.json({ message: "A valid event slug is required" }, { status: 400 });
        }

        const event = await Event.findOne({ slug: sanitizedSlug }).lean();

        if (!event) {
            return NextResponse.json({ message: `Event with slug '${sanitizedSlug}' not found` }, { status: 404 });
        }

        return NextResponse.json({ message: "Event fetched successfully", event }, { status: 200 });
    } catch (error) {
        if (process.env.NODE_ENV === 'development') {
            console.error("Error fetching event by slug:", error);
        }

        if (error instanceof Error)
        {
            if (error.message.includes('MONGODB_URI')) {
                return NextResponse.json({ message: "Database configuration error" }, { status: 500 });
            }

            return NextResponse.json({ message: "Failed to fetch event", error: error }, { status: 500 });
        }

        return NextResponse.json({ message: "An unexpected error occurred" }, { status: 500 });
    }
}