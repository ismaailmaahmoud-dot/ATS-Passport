import type { Metadata } from "next";
import { BuildCvPage } from "@/components/build-cv/BuildCvPage";

export const metadata: Metadata = {
  title: "Build CV | ATS Platform",
  description:
    "Build an ATS-friendly CV tailored to your target job with AI guidance and a live CV preview.",
};

export default function BuildCvRoute() {
  return <BuildCvPage />;
}
