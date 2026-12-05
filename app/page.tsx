import {Suspense} from "react";
import PageBody from "@/components/PageBody";

const Page = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PageBody />
        </Suspense>
    );
}

export default Page;