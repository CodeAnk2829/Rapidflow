import Appbar from "@/components/Appbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import UseCases from "@/components/landing/UseCases";
import Faq from "@/components/landing/Faq";
import CtaBanner from "@/components/landing/CtaBanner";

export default function Home() {
    return <div>
        <Appbar />
        <Hero />
        <HowItWorks />
        <Features />
        <UseCases />
        <Faq />
        <CtaBanner />
        <Footer />
    </div>
}
