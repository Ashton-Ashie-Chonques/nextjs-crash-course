import {Suspense} from "react";
import EventDetailsBody from "@/components/EventDetailsBody";

const EventDetailsPage = async ({params}: {params: Promise<{slug:string}>}) => {
    const slug = params.then((p) => p.slug);

    return (
        <main>
            <Suspense fallback={<div>Loading...</div>}>
                <EventDetailsBody params={slug} />
            </Suspense>
        </main>
    );
}

export default EventDetailsPage
