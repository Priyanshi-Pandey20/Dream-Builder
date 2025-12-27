"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Hero from "../components/hero/Hero";

import ClientLogoScroller from "@/components/ui/ScrollBar";
import IdeaHeroSection from "@/components/hero/IdeaHeroSection";
import JourneyCardsSection from "@/components/hero/JourneyCardsSection";
import OurServicesSection from "@/components/hero/ServicesSection";
import TwoCardInfoSection from "@/components/hero/TwoCardInfoSection";
import BalloonCard from "@/components/hero/BalloonCard";
import PoweredByLogoScroller from "@/components/ui/PoweredBy";
import CustomFooter from "@/components/layout/Footer";
import QuestionJarSection from "@/components/hero/QuestionJarSection";
import GuidanceSection from "@/components/hero/GuidanceSection";




export default function Home() {
  const router = useRouter();

  return (
    <div>
      <Navbar />
      <Hero />

      <div className="w-full h-[150px]">
        <ClientLogoScroller />
      </div>

      <IdeaHeroSection />
      <JourneyCardsSection />
      <OurServicesSection/>
      <BalloonCard/>
      <PoweredByLogoScroller/>
      <GuidanceSection/>
      <TwoCardInfoSection/>
      <QuestionJarSection/>
      <CustomFooter/>
     
     
    
    </div>
  );
}
