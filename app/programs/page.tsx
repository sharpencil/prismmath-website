import type { Metadata } from "next";
import ProgramsClient from "./ProgramsClient";

export const metadata: Metadata = {
    title: "Math Programs in Austin & Round Rock | Pre-Algebra to AP Calculus & DSAT — PRISMMath",
    description:
        "Explore PRISMMath Academy's structured math tracks in Austin, TX: Pre-Algebra, Algebra 1 & 2, Geometry, Precalculus, AP Calculus, Digital SAT Math, and AMC 8.",
    alternates: {
        canonical: "https://prismmath.com/programs",
    },
    openGraph: {
        title: "Math Programs in Austin & Round Rock | Pre-Algebra to AP Calculus & DSAT — PRISMMath",
        description:
            "Explore PRISMMath Academy's structured math tracks in Austin, TX: Pre-Algebra, Algebra 1 & 2, Geometry, Precalculus, AP Calculus, Digital SAT Math, and AMC 8.",
        url: "https://prismmath.com/programs",
        siteName: "PRISMMath Academy",
        locale: "en_US",
        type: "website",
        images: [
            {
                url: "/hero-prism-white.png",
                width: 1200,
                height: 630,
                alt: "Math Programs in Austin & Round Rock | PRISMMath Academy",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Math Programs in Austin & Round Rock | Pre-Algebra to AP Calculus & DSAT — PRISMMath",
        description:
            "Explore PRISMMath Academy's structured math tracks in Austin, TX: Pre-Algebra, Algebra 1 & 2, Geometry, Precalculus, AP Calculus, Digital SAT Math, and AMC 8.",
        images: ["/hero-prism-white.png"],
    },
};

export default function Programs() {
    return <ProgramsClient />;
}
