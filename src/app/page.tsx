"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="grid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Rooms",
          id: "#rooms",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Dining",
          id: "#dining",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Bayleaf Inn"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "plain",
      }}
      title="Welcome to Bayleaf Inn"
      description="Experience unparalleled hospitality and comfort in our boutique inn."
      buttons={[
        {
          text: "Book Now",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-beautiful-luxury-bedroom-suite-hotel-with-tv-working-table_105762-2022.jpg?_wi=1",
          imageAlt: "Luxurious Hotel Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-modern-style-bedroom-interior-hotel-bedroom-generative-ai-illustration_1258-151611.jpg?_wi=1",
          imageAlt: "Comfortable Suite",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/photo-outdoor-pool-palm-trees-exotic-landscape-with-forest-lake_197531-9178.jpg?_wi=1",
          imageAlt: "Resort View",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-taking-photo-food_23-2149304401.jpg?_wi=1",
          imageAlt: "Lobby Area",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/outdoor-portrait-woman-white-wedding-dress-sitting-near-blue-swimming-pool-with-flowers-orchid_343596-222.jpg?_wi=1",
          imageAlt: "Exterior Balcony",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/two-pretty-girls-summer-park_1157-20414.jpg",
          imageAlt: "Garden Lounge",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Your Home Away From Home"
      description={[
        "Bayleaf Inn offers a serene escape, combining modern luxury with traditional hospitality.",
        "Our property features beautifully appointed rooms, exquisite dining options, and personalized service to ensure your stay is memorable.",
      ]}
    />
  </div>

  <div id="rooms" data-section="rooms">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "room1",
          brand: "Suite",
          name: "King Deluxe Suite",
          price: "$299/night",
          rating: 5,
          reviewCount: "120 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-modern-luxury-bedroom-suite-bathroom_105762-1936.jpg",
        },
        {
          id: "room2",
          brand: "Suite",
          name: "Queen Garden View",
          price: "$249/night",
          rating: 5,
          reviewCount: "98 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/pillow-bed-decoration-bedroom_1339-7406.jpg",
        },
        {
          id: "room3",
          brand: "Suite",
          name: "Executive Balcony",
          price: "$349/night",
          rating: 5,
          reviewCount: "85 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/hotel-room-with-lit-lamp_1203-547.jpg",
        },
        {
          id: "room4",
          brand: "Suite",
          name: "Standard Comfort",
          price: "$199/night",
          rating: 4,
          reviewCount: "65 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/cozy-bedroom-with-pendant-lamp-orchid-home-comfort_169016-70987.jpg",
        },
        {
          id: "room5",
          brand: "Suite",
          name: "Family Suite",
          price: "$399/night",
          rating: 5,
          reviewCount: "110 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/tropical-vacation-spot_23-2151982382.jpg",
        },
        {
          id: "room6",
          brand: "Suite",
          name: "Junior Oasis",
          price: "$279/night",
          rating: 5,
          reviewCount: "72 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/cozy-lively-home-interior-design_23-2151118971.jpg",
        },
      ]}
      title="Explore Our Rooms"
      description="Choose from our selection of premium suites designed for relaxation and elegance."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Limited Hours Fitness",
          "Wait-Time In-Room Dining",
        ],
      }}
      positiveCard={{
        items: [
          "24/7 Personalized Concierge",
          "Complimentary Gourmet Breakfast",
          "High-Speed Business Internet",
          "Private Spa Access",
        ],
      }}
      title="Premium Guest Services"
      description="Enjoy a range of world-class amenities designed to elevate your stay."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          date: "Oct 2023",
          title: "Incredible stay",
          quote: "The service was exceptional. Will be back!",
          tag: "Returning Guest",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-with-digital-tablet-sitting-waiting-area_107420-95811.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-beautiful-luxury-bedroom-suite-hotel-with-tv-working-table_105762-2022.jpg?_wi=2",
          imageAlt: "portrait of hotel guest",
        },
        {
          id: "2",
          name: "Michael R.",
          date: "Sep 2023",
          title: "Beautiful rooms",
          quote: "Stunning design and very peaceful surroundings.",
          tag: "Business",
          avatarSrc: "http://img.b2bpic.net/free-photo/black-african-american-business-male-female-drinks-coffee-using-laptop-restaurant_613910-9002.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-modern-style-bedroom-interior-hotel-bedroom-generative-ai-illustration_1258-151611.jpg?_wi=2",
          imageAlt: "portrait of hotel guest",
        },
        {
          id: "3",
          name: "Emily K.",
          date: "Aug 2023",
          title: "Amazing breakfast",
          quote: "Best breakfast I've had at a hotel in years.",
          tag: "Leisure",
          avatarSrc: "http://img.b2bpic.net/free-photo/female-using-tablet-chilling-bed_273443-348.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-outdoor-pool-palm-trees-exotic-landscape-with-forest-lake_197531-9178.jpg?_wi=2",
          imageAlt: "portrait of hotel guest",
        },
        {
          id: "4",
          name: "David W.",
          date: "Jul 2023",
          title: "Professional staff",
          quote: "Staff went out of their way to assist us.",
          tag: "Returning Guest",
          avatarSrc: "http://img.b2bpic.net/free-photo/waitress-serving-cup-coffee-customers_1170-653.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-taking-photo-food_23-2149304401.jpg?_wi=2",
          imageAlt: "portrait of hotel guest",
        },
        {
          id: "5",
          name: "Olivia M.",
          date: "Jun 2023",
          title: "So relaxing",
          quote: "A perfect weekend getaway spot.",
          tag: "Leisure",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-young-woman-sitting-bed-holding-coffee-cup_23-2147906461.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/outdoor-portrait-woman-white-wedding-dress-sitting-near-blue-swimming-pool-with-flowers-orchid_343596-222.jpg?_wi=2",
          imageAlt: "portrait of hotel guest",
        },
      ]}
      title="What Our Guests Say"
      description="Your comfort and satisfaction are our top priority."
    />
  </div>

  <div id="dining" data-section="dining">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15+",
          title: "Global Chefs",
          description: "Expert culinary team",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-luxury-comfortable-white-pillow-bed-decoration-bedroom_74190-8670.jpg",
        },
        {
          id: "m2",
          value: "100%",
          title: "Fresh Ingredients",
          description: "Local source guarantee",
          imageSrc: "http://img.b2bpic.net/free-photo/pillow-bed-decoration-bedroom_1339-7400.jpg",
        },
        {
          id: "m3",
          value: "20+",
          title: "Signature Recipes",
          description: "Hand-crafted dishes",
          imageSrc: "http://img.b2bpic.net/free-photo/pillow-bed_74190-6082.jpg",
        },
      ]}
      title="The Bayleaf Dining Experience"
      description="Our restaurant serves seasonal, locally-sourced gourmet dishes."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "What is the check-in time?",
          content: "Check-in is at 3:00 PM.",
        },
        {
          id: "faq2",
          title: "Is parking available?",
          content: "Yes, we provide complimentary parking.",
        },
        {
          id: "faq3",
          title: "Do you offer pet accommodation?",
          content: "Yes, we are pet-friendly.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/receptionists-elegant-suits-work-hours_23-2149714407.jpg"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Have questions? We have answers to help you prepare for your stay."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Ready to experience Bayleaf Inn? Book your stay today by calling 9531978999 or contacting us directly."
      buttons={[
        {
          text: "Call Now",
          href: "tel:9531978999",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Rooms",
              href: "#rooms",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          items: [
            {
              label: "Dining",
              href: "#dining",
            },
            {
              label: "Gallery",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Terms",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Bayleaf Inn"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
