import {Suspense} from "react";
import EventDetailsBody from "@/components/EventDetailsBody";

const EventDetailsPage = async ({params}: {params: Promise<{slug:string}>}) => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <EventDetailsBody params={params} />
        </Suspense>
    );
}

export default EventDetailsPage
