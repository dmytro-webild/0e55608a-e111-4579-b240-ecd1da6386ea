"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import FaqBase from "@/components/sections/faq/FaqBase";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Calendar, HelpCircle } from "lucide-react";

export default function ContactPage() {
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

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Ready to Transform Your Wellness?"
          ctaDescription="Book your personalized consultation with our medical team today. We're here to design your optimal wellness protocol."
          ctaButton={{
            text: "Schedule Your Appointment",
            href: "https://booking.vitatherapy.jo",
          }}
          ctaIcon={Calendar}
          faqs={[
            {
              id: "contact-1",
              title: "How do I book an appointment?",
              content: "Click 'Schedule Your Appointment' above or call our wellness concierge at +962-6-VITACARE. We typically confirm appointments within 24 hours.",
            },
            {
              id: "contact-2",
              title: "What should I bring to my first visit?",
              content: "Bring a valid ID and any relevant health information. If you're on medications or have health conditions, please bring a list. Our medical team will review everything during your consultation.",
            },
            {
              id: "contact-3",
              title: "Where is VitaTherapy located?",
              content: "We're located in Amman's premier wellness district, easily accessible from all major business and residential areas. Ample parking and valet service available for client convenience.",
            },
            {
              id: "contact-4",
              title: "Do you accept insurance or offer payment plans?",
              content: "We work with select insurance providers. Flexible payment plans are available for multi-session packages. Contact our team for specific details about coverage and options.",
            },
          ]}
          useInvertedBackground={false}
          animationType="slide-up"
          showCard={true}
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
              content: "Most IV therapy sessions take between 30-60 minutes depending on the protocol. The initial consultation is typically 45 minutes. We schedule appointments with buffer time to ensure a relaxed, unhurried experience.",
            },
            {
              id: "faq-2",
              title: "Is IV therapy safe?",
              content: "Absolutely. All our protocols are administered by internationally-trained medical professionals following strict medical-grade safety standards. We use pharmaceutical-grade nutrients and maintain rigorous hygiene and sterility protocols.",
            },
            {
              id: "faq-3",
              title: "How often should I receive IV therapy?",
              content: "This depends on your wellness goals and current health status. Some clients benefit from weekly sessions for optimization, while others prefer monthly maintenance. During your consultation, our medical team will recommend a personalized protocol.",
            },
            {
              id: "faq-4",
              title: "What are the benefits of IV therapy?",
              content: "IV therapy delivers nutrients directly into the bloodstream for maximum absorption and faster results. Benefits include increased energy, improved immunity, better recovery, enhanced mental clarity, and optimized athletic performance.",
            },
            {
              id: "faq-5",
              title: "Do you offer consultations for expatriates and travelers?",
              content: "Yes, we specialize in serving internationally-minded clients. We offer flexible scheduling for expatriates and travelers, including same-day appointments when needed. Our team speaks English and understands the wellness needs of international clients.",
            },
            {
              id: "faq-6",
              title: "What makes VitaTherapy different from other wellness clinics?",
              content: "We combine medical expertise with luxury hospitality. Our internationally-trained professionals, evidence-based protocols, premium facility, and personalized approach set us apart as Jordan's premier IV therapy and wellness center.",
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
          columns={footerColumns}
          logoText="VitaTherapy"
          copyrightText="© 2025 VitaTherapy | Premium IV Therapy & Wellness Clinic, Amman, Jordan"
        />
      </div>
    </ThemeProvider>
  );
}