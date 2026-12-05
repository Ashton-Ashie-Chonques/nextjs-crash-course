import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import {IEvent} from "@/database/event.model";
import {cacheLife} from "next/cache";

const rawBaseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
const BASE_URL = rawBaseUrl.startsWith("http") ? rawBaseUrl : `https://${rawBaseUrl}`;

async function PageBody() {
    'use cache'
    cacheLife('hours');

    let events: IEvent[] = [];

    try {
        const request = await fetch(`${BASE_URL}/api/events`);

        if (!request.ok) {
            console.error(`Failed to fetch events: ${request.status} ${request.statusText}`);
        } else {
            const response = await request.json();
            events = response.events;
        }
    } catch (error) {
        console.error("Error fetching featured events:", error);
    }

    if (events.length === 0) {
        console.error("No events found");
    }

    return (
        <section>
            <h1 className="text-center">The Hub for Every Dev <br/> Event You Can't Miss</h1>
            <p className="text-center mt-5">Hackathons, Meetups, and Conferences, All in One Place</p>

            <ExploreBtn/>

            <div className="mt-20 space-y-7">
                <h3>Featured Events</h3>

                <ul className="events">
                    {events && events.length > 0 && events.map((event) => (
                        <li key={event.slug || event.title} className="list-none">
                            <EventCard {...event} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default PageBody
