"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroBillboardTestimonial from "@/components/sections/hero/HeroBillboardTestimonial";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Sparkles, Shield, Zap, HelpCircle, Calendar } from "lucide-react";

export default function HomePage() {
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
        { label: "Book Appointment", href: "/" },
        { label: "FAQ", href: "/" },
        { label: "Contact Us", href: "/" },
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

      <div id="hero" data-section="hero">
        <HeroBillboardTestimonial
          title="Experience the Future of Wellness in Jordan"
          description="Advanced IV therapy for energy, immunity, and vitality, delivered by experienced medical professionals in a luxury healing environment"
          tag="Premium Wellness"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Book Your Appointment",
              href: "/",
            },
            {
              text: "Learn More",
              href: "/services",
            },
          ]}
          buttonAnimation="slide-up"
          testimonials={[
            {
              name: "Sarah Al-Rashid",
              handle: "CEO, Tech Ventures",
              testimonial:
                "VitaTherapy transformed my energy levels. The professional team and luxurious setting make me feel truly cared for.",
              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/portrait-young-business-woman-standing-bu-office-building_1303-31732.jpg",
              imageAlt: "Sarah Al-Rashid testimonial",
            },
            {
              name: "Michael Johnson",
              handle: "International Executive",
              testimonial:
                "Finally, medical-grade wellness treatments in Jordan. The expertise and attention to detail are exceptional.",
              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1675.jpg",
              imageAlt: "Michael Johnson testimonial",
            },
            {
              name: "Layla Mansour",
              handle: "Wellness Entrepreneur",
              testimonial:
                "The IV infusion protocols are evidence-based and results speak for themselves. Highly recommended for anyone serious about vitality.",
              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-5399.jpg",
              imageAlt: "Layla Mansour testimonial",
            },
          ]}
          background="radial-gradient"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/close-up-doctor-holding-syringe-vial_23-2149551123.jpg?_wi=1"
          imageAlt="VitaTherapy luxury wellness clinic"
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
            {
              value: "15+",
              title: "Years Medical Experience",
            },
            {
              value: "1000+",
              title: "Satisfied Clients",
            },
            {
              value: "25+",
              title: "Specialized Protocols",
            },
            {
              value: "100%",
              title: "Medical Grade Standards",
            },
          ]}
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/group-happy-business-colleagues-holding-hands-unity-after-successful-job-there-are-people-background_637285-177.jpg?_wi=1"
          imageAlt="VitaTherapy medical team and facility"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardOne
          title="Transform Your Wellness"
          description="Discover our comprehensive IV therapy protocols designed for energy optimization, immune enhancement, and complete vitality restoration"
          tag="Our Services"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Book Consultation",
              href: "/",
            },
          ]}
          buttonAnimation="slide-up"
          features={[
            {
              title: "Energy Optimization IV",
              description:
                "Revitalize with our premium energy protocol. Vitamin B complex, amino acids, and CoQ10 deliver sustained vitality and mental clarity for busy professionals.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/close-up-doctor-holding-syringe-vial_23-2149551123.jpg?_wi=2",
              imageAlt: "Energy Optimization IV therapy",
            },
            {
              title: "Immune Enhancement",
              description:
                "Fortify your immune system with high-dose vitamin C, zinc, and selenium. Preventative wellness designed for health-conscious individuals and travelers.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/young-happy-female-athlete-stretching-while-exercising-her-living-room_637285-6240.jpg?_wi=1",
              imageAlt: "Immune Enhancement therapy",
            },
            {
              title: "Athletic Recovery",
              description:
                "Accelerate recovery with specialized amino acid blends, electrolytes, and anti-inflammatory compounds. Perfect for athletes and fitness enthusiasts.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/electromagnetic-therapy-back-physiotherapist-doctor-uses-medical-equipment_169016-40224.jpg?_wi=1",
              imageAlt: "Athletic Recovery therapy",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="VitaTherapy has become an essential part of my wellness routine. The combination of medical expertise and luxury care sets a new standard for premium healthcare in Jordan."
          rating={5}
          author="Dr. Fatima Kamal - Executive & Wellness Advocate"
          avatars={[
            {
              src: "http://img.b2bpic.net/free-photo/portrait-young-business-woman-standing-bu-office-building_1303-31732.jpg",
              alt: "Dr. Fatima Kamal",
            },
            {
              src: "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1675.jpg",
              alt: "Client testimonial",
            },
            {
              src: "http://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-5399.jpg",
              alt: "Client testimonial",
            },
            {
              src: "http://img.b2bpic.net/free-photo/senior-businessman-with-arms-crossed-outside-modern-office-building_1139-1077.jpg",
              alt: "Client testimonial",
            },
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardFourteen
          title="Why VitaTherapy Leads Premium Wellness"
          tag="Clinical Excellence"
          tagAnimation="slide-up"
          metrics={[
            {
              id: "protocols",
              value: "25+",
              description: "Specialized IV therapy protocols",
            },
            {
              id: "experience",
              value: "15+",
              description: "Years of combined medical experience",
            },
            {
              id: "satisfaction",
              value: "98%",
              description: "Client satisfaction and retention rate",
            },
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Everything you need to know about our IV therapy treatments, safety protocols, and wellness services"
          tag="Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "faq-1",
              title: "How long does an IV therapy session take?",
              content:
                "Most IV therapy sessions take between 30-60 minutes depending on the protocol. The initial consultation is typically 45 minutes. We schedule appointments with buffer time to ensure a relaxed, unhurried experience.",
            },
            {
              id: "faq-2",
              title: "Is IV therapy safe?",
              content:
                "Absolutely. All our protocols are administered by internationally-trained medical professionals following strict medical-grade safety standards. We use pharmaceutical-grade nutrients and maintain rigorous hygiene and sterility protocols.",
            },
            {
              id: "faq-3",
              title: "How often should I receive IV therapy?",
              content:
                "This depends on your wellness goals and current health status. Some clients benefit from weekly sessions for optimization, while others prefer monthly maintenance. During your consultation, our medical team will recommend a personalized protocol.",
            },
            {
              id: "faq-4",
              title: "What are the benefits of IV therapy?",
              content:
                "IV therapy delivers nutrients directly into the bloodstream for maximum absorption and faster results. Benefits include increased energy, improved immunity, better recovery, enhanced mental clarity, and optimized athletic performance.",
            },
            {
              id: "faq-5",
              title: "Do you offer consultations for expatriates and travelers?",
              content:
                "Yes, we specialize in serving internationally-minded clients. We offer flexible scheduling for expatriates and travelers, including same-day appointments when needed. Our team speaks English and understands the wellness needs of international clients.",
            },
            {
              id: "faq-6",
              title: "What makes VitaTherapy different from other wellness clinics?",
              content:
                "We combine medical expertise with luxury hospitality. Our internationally-trained professionals, evidence-based protocols, premium facility, and personalized approach set us apart as Jordan's premier IV therapy and wellness center.",
            },
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          showCard={true}
          animationType="smooth"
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