import Animations from "@/components/Animations";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RequestInfo from "@/components/RequestInfo";
import { Career, Closing, Courses, Services, WhyUs } from "@/components/Sections";
import Testimonials from "@/components/Testimonials";
import VideoBand from "@/components/VideoBand";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <RequestInfo />
        <VideoBand />
        <WhyUs />
        <Courses />
        <Career />
        <Testimonials />
        <Gallery />
        <Services />
        <Closing />
      </main>
      <Footer />
      <FloatingContact />
      <Animations />
    </>
  );
}
