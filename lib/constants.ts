export type EventItem = {
    image: string;
    title: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

export const events: EventItem[] = [
    {
        image: "/images/event1.png",
        title: "React Day Berlin 2026",
        slug: "react-day-berlin-2026",
        location: "Berlin, Germany",
        date: "December 4 & 7, 2026",
        time: "9:00 AM - 5:00 PM",
    },
    {
        image: "/images/event2.png",
        title: "KubeCon + CloudNativeCon Europe 2027",
        slug: "kubecon-cloudnativecon-europe-2027",
        location: "Barcelona, Spain",
        date: "March 15-18, 2027",
        time: "9:00 AM - 5:00 PM",
    },
    {
        image: "/images/event3.png",
        title: "React Summit Asia 2027",
        slug: "react-summit-asia-2027",
        location: "Singapore",
        date: "April 15 & 19, 2027",
        time: "9:00 AM - 5:00 PM",
    },
    {
        image: "/images/event4.png",
        title: "React Conf Japan 2027",
        slug: "react-conf-japan-2027",
        location: "Tokyo, Japan",
        date: "April 24, 2027",
        time: "9:00 AM - 5:00 PM",
    },
    {
        image: "/images/event5.png",
        title: "PyCon US 2027",
        slug: "pycon-us-2027",
        location: "Long Beach, California",
        date: "May 12-18, 2027",
        time: "9:00 AM - 5:00 PM",
    },
    {
        image: "/images/event6.png",
        title: "React Summit 2027",
        slug: "react-summit-2027",
        location: "Amsterdam, Netherlands",
        date: "May 21 & 25, 2027",
        time: "9:00 AM - 5:00 PM",
    },
];