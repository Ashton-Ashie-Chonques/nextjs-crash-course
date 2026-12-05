'use server';

import { connection } from 'next/server';
import {Event} from '@/database/event.model';
import connectToDatabase from "@/lib/mongodb";

export const getSimilarEventsBySlug = async (slug: string) => {
    try {
        await connection();
        await connectToDatabase();

        const event = await Event.findOne({slug});

        if (!event) return [];

        const similarEvents = await Event.find({
            _id: { $ne: event._id },
            tags: { $in: event.tags ?? [] },
        }).lean();

        return similarEvents.map((doc) => ({
            ...doc,
            _id: doc._id.toString()
        }));
    } catch (e) {
        return [];
    }
}