import Hero from "@/components/Hero";
import WhoHeIs from "@/components/WhoHeIs";
import Metrics from "@/components/Metrics";
import WhatHeDoes from "@/components/WhatHeDoes";
import SelectedWork from "@/components/SelectedWork";
import Thinking from "@/components/Thinking";
import Gallery from "@/components/Gallery";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <WhoHeIs />
        <Metrics />
        <WhatHeDoes />
        <SelectedWork />
        <Thinking />
        <Gallery />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
