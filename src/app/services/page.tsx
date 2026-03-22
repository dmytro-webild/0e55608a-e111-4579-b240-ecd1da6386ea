"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Zap, Calendar } from "lucide-react";

export default function ServicesPage() {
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
        { label: "About Us", href: "/" },
        { label: "Our Team", href: "/" },
        { label: "Testimonials", href: "/" },
        { label: "Blog", href: "/" },
      ],
    },
    {
      title: "Support",
      items: [
        { label: "Book Appointment", href: "/services" },
        { label: "FAQ", href: "/services" },
        { label: "Contact Us", href: "/services" },
        { label: "Wellness Guide", href: "/services" },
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

      <div id="services-detailed" data-section="services-detailed">
        <FeatureCardOne
          title="Our Complete Service Portfolio"
          description="Comprehensive IV therapy treatments tailored to your specific wellness goals. Each protocol is scientifically formulated and administered by internationally-trained medical professionals."
          tag="Service Details"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Book Your Treatment",
              href: "/",
            },
          ]}
          buttonAnimation="slide-up"
          features={[
            {
              title: "Energy Optimization IV",
              description:
                "Revitalize with our premium energy protocol. Vitamin B complex, amino acids, and CoQ10 deliver sustained vitality and mental clarity for busy professionals. Perfect for executives, entrepreneurs, and high-performance individuals.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/close-up-doctor-holding-syringe-vial_23-2149551123.jpg?_wi=3",
              imageAlt: "Energy Optimization IV therapy",
            },
            {
              title: "Immune Enhancement",
              description:
                "Fortify your immune system with high-dose vitamin C, zinc, and selenium. Preventative wellness designed for health-conscious individuals and travelers. Strengthen your body's natural defenses with medical-grade protocols.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/young-happy-female-athlete-stretching-while-exercising-her-living-room_637285-6240.jpg?_wi=2",
              imageAlt: "Immune Enhancement therapy",
            },
            {
              title: "Athletic Recovery",
              description:
                "Accelerate recovery with specialized amino acid blends, electrolytes, and anti-inflammatory compounds. Perfect for athletes and fitness enthusiasts who demand peak performance and rapid recovery between training sessions.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/electromagnetic-therapy-back-physiotherapist-doctor-uses-medical-equipment_169016-40224.jpg?_wi=2",
              imageAlt: "Athletic Recovery therapy",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="services-metrics" data-section="services-metrics">
        <MetricCardFourteen
          title="Service Excellence by the Numbers"
          tag="Proven Results"
          tagAnimation="slide-up"
          metrics={[
            {
              id: "protocols",
              value: "25+",
              description: "Customized IV therapy protocols available",
            },
            {
              id: "satisfaction",
              value: "98%",
              description: "Client satisfaction rating from recent treatments",
            },
            {
              id: "results",
              value: "85%",
              description: "Notice improved energy within 24 hours",
            },
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="services-contact" data-section="services-contact">
        <ContactFaq
          ctaTitle="Ready to Start Your Wellness Journey?"
          ctaDescription="Book a consultation with our medical team to design your personalized IV therapy protocol. We'll assess your goals and create the perfect treatment plan for you."
          ctaButton={{
            text: "Schedule Your Consultation",
            href: "/",
          }}
          ctaIcon={Calendar}
          faqs={[
            {
              id: "service-faq-1",
              title: "What should I expect during my first appointment?",
              content:
                "Your initial consultation includes a comprehensive health assessment, discussion of your wellness goals, and a personalized protocol recommendation. The first IV session typically takes 45-60 minutes. Subsequent appointments are 30-45 minutes.",
            },
            {
              id: "service-faq-2",
              title: "Can I combine multiple protocols?",
              content:
                "Absolutely. Many clients benefit from combining protocols for enhanced results. Our medical team can design a custom combination tailored to your specific needs and health profile.",
            },
            {
              id: "service-faq-3",
              title: "How soon will I see results?",
              content:
                "Many clients report feeling increased energy within 24 hours. Cumulative benefits develop over multiple sessions. For best results, we recommend consistent treatment as part of your wellness routine.",
            },
            {
              id: "service-faq-4",
              title: "Is there any downtime after treatment?",
              content:
                "No downtime required. Most clients return to their daily activities immediately after treatment. Some experience a gentle energy boost that continues throughout the day.",
            },
          ]}
          useInvertedBackground={false}
          animationType="slide-up"
          showCard={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="VitaTherapy"
          copyrightText="© 2025 VitaTherapy | Premium IV Therapy & Wellness Clinic, Amman, Jordan"
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}