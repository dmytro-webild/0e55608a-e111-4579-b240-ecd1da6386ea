"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Shield, Zap } from "lucide-react";

export default function AboutPage() {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Testimonials", id: "testimonials" },
    { name: "Contact", id: "contact" },
  ];

  const footerColumns = [
    {
      title: "Services",
      items: [
        { label: "Energy Optimization", href: "/services" },
        { label: "Immune Enhancement", href: "/services" },
        { label: "Athletic Recovery", href: "/services" },
        { label: "Custom Protocols", href: "/services" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Our Team", href: "/about" },
        { label: "Testimonials", href: "/" },
        { label: "Blog", href: "/" },
      ],
    },
    {
      title: "Support",
      items: [
        { label: "Book Appointment", href: "/contact" },
        { label: "FAQ", href: "/" },
        { label: "Contact Us", href: "/contact" },
        { label: "Wellness Guide", href: "/" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Medical Disclaimer", href: "#" },
        { label: "Careers", href: "#" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="small"
      sizing="mediumLargeSizeMediumTitles"
      background="noiseDiagonalGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={navItems}
          brandName="VitaTherapy"
          bottomLeftText="Premium IV Therapy | Jordan"
          bottomRightText="hello@vitatherapy.jo"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          title="Jordan's Premier IV Infusion & Wellness Center"
          description="VitaTherapy combines cutting-edge medical science with luxury wellness practices. Our internationally-trained medical professionals deliver personalized IV therapy protocols in an elegant, therapeutic environment designed for optimal healing and vitality enhancement."
          tag="Medical Excellence"
          tagIcon={Shield}
          tagAnimation="slide-up"
          metrics={[
            { value: "15+", title: "Years Medical Experience" },
            { value: "1000+", title: "Satisfied Clients" },
            { value: "25+", title: "Specialized Protocols" },
            { value: "100%", title: "Medical Grade Standards" },
          ]}
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/group-happy-business-colleagues-holding-hands-unity-after-successful-job-there-are-people-background_637285-177.jpg?_wi=2"
          imageAlt="professional medical team clinic consultation"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardOne
          title="Our Specialized Services"
          description="Discover our comprehensive IV therapy protocols designed for energy optimization, immune enhancement, and complete vitality restoration"
          tag="Our Services"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[{ text: "Book Consultation", href: "/contact" }]}
          buttonAnimation="slide-up"
          features={[
            {
              title: "Evidence-Based Protocols",
              description: "Each IV therapy protocol is designed using the latest medical research and international best practices. Our medical team continuously updates treatments based on emerging wellness science.",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-doctor-holding-syringe-vial_23-2149551123.jpg?_wi=4",
              imageAlt: "Energy Optimization IV therapy",
            },
            {
              title: "Personalized Wellness Plans",
              description: "We understand that each client has unique wellness goals. Our consultations include comprehensive health assessments to design custom IV therapy protocols tailored to your specific needs.",
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-relaxing-spa_23-2151178229.jpg",
              imageAlt: "Immune Enhancement therapy",
            },
            {
              title: "Premium Facility Experience",
              description: "Every visit to VitaTherapy is designed for comfort and relaxation. Our luxury facility features private treatment rooms, therapeutic ambiance, and concierge service for a truly premium wellness experience.",
              imageSrc: "http://img.b2bpic.net/free-photo/electromagnetic-therapy-back-physiotherapist-doctor-uses-medical-equipment_169016-40224.jpg?_wi=3",
              imageAlt: "Athletic Recovery therapy",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardFourteen
          title="Why VitaTherapy Leads Premium Wellness"
          tag="Clinical Excellence"
          tagAnimation="slide-up"
          metrics={[
            { id: "protocols", value: "25+", description: "Specialized IV therapy protocols" },
            { id: "experience", value: "15+", description: "Years of combined medical experience" },
            { id: "satisfaction", value: "98%", description: "Client satisfaction and retention rate" },
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={footerColumns}
          logoText="VitaTherapy"
          copyrightText="© 2025 VitaTherapy | Premium IV Therapy & Wellness Clinic, Amman, Jordan"
        />
      </div>
    </ThemeProvider>
  );
}