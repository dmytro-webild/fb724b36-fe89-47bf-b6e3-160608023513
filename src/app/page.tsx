"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Car, Circle, Clock, DollarSign, Info, MapPin, Settings, Wrench, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLarge"
        background="floatingGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Why Us",
          id: "why",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Carlos’ Flat Fixed"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "radial-gradient",
      }}
      title="Flat Tire? We Fix It Fast — 24/7 in NYC"
      description="Trusted by 600+ drivers. Back on the road in minutes."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/glad-brunette-young-woman-smiles-happily-keeps-thumbs-up-shows-approval-sign-satisfied-with-service-good-feedback-says-its-excellent-dressed-casual-pink-t-shirt-isolated-white-background_273609-61011.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-working-as-truck-driver_23-2151489868.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-auto-repairman-his-colleague-communicating-while-working-together-workshop_637285-7662.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-mechanic-talking-phone-while-using-computer-auto-repair-shop_637285-9342.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/repairman-fixing-tyre-shop_23-2147897833.jpg",
          alt: "Carlos",
        },
      ]}
      avatarText="4.2 Rating from 600+ Drivers"
      buttons={[
        {
          text: "Call Now: (212) 765-1280",
          href: "tel:2127651280",
        },
        {
          text: "Request Service",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text-icon",
          text: "24/7 Availability",
          icon: Clock,
        },
        {
          type: "text-icon",
          text: "Fast NYC Response",
          icon: MapPin,
        },
        {
          type: "text-icon",
          text: "Expert Technicians",
          icon: Wrench,
        },
        {
          type: "text-icon",
          text: "Transparent Pricing",
          icon: DollarSign,
        },
        {
          type: "text-icon",
          text: "All Vehicle Makes",
          icon: Car,
        },
      ]}
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Miller",
          handle: "@sarahm",
          testimonial: "Fixed my flat in under 10 minutes. Absolute life saver on my way to work!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/glad-brunette-young-woman-smiles-happily-keeps-thumbs-up-shows-approval-sign-satisfied-with-service-good-feedback-says-its-excellent-dressed-casual-pink-t-shirt-isolated-white-background_273609-61011.jpg?_wi=1",
        },
        {
          id: "t2",
          name: "James Chen",
          handle: "@jchen",
          testimonial: "Fast, professional, and friendly. Best tire repair in the city, hands down.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-working-as-truck-driver_23-2151489868.jpg",
        },
        {
          id: "t3",
          name: "Elena Rodriguez",
          handle: "@elenar",
          testimonial: "24/7 service is real! They came through at 3 AM when I was stranded in Brooklyn.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-auto-repairman-his-colleague-communicating-while-working-together-workshop_637285-7662.jpg",
        },
        {
          id: "t4",
          name: "David Smith",
          handle: "@dsmith",
          testimonial: "Professional shop, fair pricing, and they know exactly what they are doing.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-mechanic-talking-phone-while-using-computer-auto-repair-shop_637285-9342.jpg",
        },
        {
          id: "t5",
          name: "Maria Garcia",
          handle: "@mgarcia",
          testimonial: "Came right to my apartment. Could not have asked for better service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/glad-brunette-young-woman-smiles-happily-keeps-thumbs-up-shows-approval-sign-satisfied-with-service-good-feedback-says-its-excellent-dressed-casual-pink-t-shirt-isolated-white-background_273609-61011.jpg?_wi=2",
        },
      ]}
      showRating={true}
      title="Trusted by NYC Drivers"
      description="Don't just take our word for it—hear from the drivers we've helped get back on the road."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Wrench,
          title: "Flat Tire Repair",
          description: "Quick patching for punctures to get you moving again.",
        },
        {
          icon: Circle,
          title: "Tire Replacement",
          description: "High-quality tires available for all makes and models.",
        },
        {
          icon: Zap,
          title: "Run-Flat Service",
          description: "Specialized support for run-flat tire systems.",
        },
        {
          icon: Info,
          title: "Walk-in Service",
          description: "No appointment needed — just show up, we're always open.",
        },
        {
          icon: Settings,
          title: "Wheel & Rim Check",
          description: "Comprehensive safety checks for your wheels and rims.",
        },
      ]}
      title="Full-Service Tire Repair"
      description="Whatever the issue, we've got the tools and the expertise to fix it fast."
    />
  </div>

  <div id="why" data-section="why">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="Why Choose Carlos' Flat Fixed?"
      description="We understand that your time is valuable. That's why we focus on speed, reliability, and 24/7 availability to handle any emergency."
      bulletPoints={[
        {
          title: "Open 24/7",
          description: "Day or night, we are here for you in NYC.",
        },
        {
          title: "15-Minute Turnaround",
          description: "Typical service is completed in under 15 minutes.",
        },
        {
          title: "Fair & Honest Pricing",
          description: "No hidden fees, just upfront pricing you can trust.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/repairman-fixing-tyre-shop_23-2147897833.jpg"
      imageAlt="Mechanic working on a tire"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "How long does it take?",
          content: "Most flat tire repairs are completed within 10-15 minutes.",
        },
        {
          id: "q2",
          title: "Do you accept walk-ins?",
          content: "Yes! Walk-ins are always welcome, no appointment necessary.",
        },
        {
          id: "q3",
          title: "Are you really open 24/7?",
          content: "Absolutely. We are staffed and ready to assist you any hour of the day or night.",
        },
        {
          id: "q4",
          title: "How much does it cost?",
          content: "Our pricing is transparent and competitive for NYC. Give us a call for a quick estimate.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Answers to common concerns about our tire repair services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get Help Now"
      title="Request Emergency Service"
      description="Fill out the form below or call us immediately for urgent help."
      imageSrc="http://img.b2bpic.net/free-photo/exhausted-vehicle-mechanic-falling-asleep-his-workshop_342744-1346.jpg"
      mediaAnimation="slide-up"
      buttonText="Get Help Now"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Call: (212) 765-1280",
              href: "tel:2127651280",
            },
            {
              label: "503 W 45th St, New York, NY",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "24/7 Emergency Service",
              href: "#",
            },
            {
              label: "Tire Repair",
              href: "#services",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
      ]}
      logoText="Carlos’ Flat Fixed"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
