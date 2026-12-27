import type { Metadata } from "next";
import ProgramsClient from "./ProgramsClient";

export const metadata: Metadata = {
    title: "K–12 Math Curriculum, Algebra 1 CBE & AMC 8 Prep | Austin, TX",
    description: "Explore PRISMMath Academy's principle-first math tracks for elementary, middle, and high school students in Round Rock ISD and Leander ISD.",
};

export default function Programs() {
    return <ProgramsClient />;
}
