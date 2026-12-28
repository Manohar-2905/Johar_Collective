"use client";

import { PageMotion } from "./components/PageMotion";
import { useState } from "react";
import { ContactSection, type InquiryType } from "./components/ContactSection";
import { CreatorsSection } from "./components/CreatorsSection";
import { HeroSection } from "./components/HeroSection";
import { ProcessSection } from "./components/ProcessSection";
import { ServicesSection } from "./components/ServicesSection";
import { SelectedWork } from "./components/SelectedWork";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

export default function Home() {
  const [inquiryType, setInquiryType] = useState<InquiryType>("Brand or business");

  const startCampaign = () => setInquiryType("Brand or business");

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader onStartCampaign={startCampaign} />

      <main id="main-content">
        <HeroSection onStartCampaign={startCampaign} />
        <SelectedWork />
        <ServicesSection onCampaign={startCampaign} />
        <ProcessSection />
        <CreatorsSection onCampaign={startCampaign} />
        <ContactSection
          inquiryType={inquiryType}
          onInquiryTypeChange={setInquiryType}
        />
      </main>

      <div data-footer-sentinel aria-hidden="true" />
      <SiteFooter onCampaign={startCampaign} />
      <PageMotion />
    </>
  );
}
