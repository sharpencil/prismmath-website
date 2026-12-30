import type { Metadata } from "next";
import ProgramsClient from "./ProgramsClient";

export const metadata: Metadata = {
    title: "Math Preparatory Courses & Small-Group Math Programs in Austin, TX | PRISMMath",
    description:
        "PhD-led math preparatory courses and small-group K-12 math programs in Northwest Austin, Round Rock, and Cedar Park—covering Singapore Math, Algebra 1 CBE prep, AMC 8/10, AP Calculus, and Digital SAT Math.",
    alternates: {
        canonical: "/programs",
    },
    openGraph: {
        title: "Math Preparatory Courses & Small-Group Math Programs in Austin, TX | PRISMMath",
        description:
            "PhD-led math preparatory courses and small-group K-12 math programs in Northwest Austin, Round Rock, and Cedar Park—covering Singapore Math, Algebra 1 CBE prep, AMC 8/10, AP Calculus, and Digital SAT Math.",
        url: "https://prismmath.com/programs",
        siteName: "PRISMMath Academy",
        locale: "en_US",
        type: "website",
    },
};

export default function Programs() {
    return <ProgramsClient />;
}
