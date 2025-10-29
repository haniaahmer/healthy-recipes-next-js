"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef();
  const textRef = useRef();
  const imageRef = useRef();
  const overlayRef = useRef();
  const ctaRef = useRef();
  const floatingRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Enhanced entrance animation with more dramatic effects
      const tl = gsap.timeline();
      
      // Animate text elements with staggered entrance
      tl.from(textRef.current.children, {
        opacity: 0,
        y: 100,
        rotationX: 15,
        duration: 1.2,
        stagger: 0.25,
        ease: "back.out(1.7)",
      })
        // Animate image with dramatic entrance
        .from(
          imageRef.current,
          {
            opacity: 0,
            scale: 0.3,
            rotation: -15,
            x: 200,
            y: 100,
            duration: 1.8,
            ease: "elastic.out(1, 0.8)",
          },
          "-=0.8"
        )
        // Animate CTA buttons with bounce effect
        .from(
          ctaRef.current.children,
          {
            opacity: 0,
            scale: 0.5,
            y: 50,
            rotation: 10,
            duration: 1.0,
            stagger: 0.15,
            ease: "bounce.out",
          },
          "-=0.6"
        );

      // Enhanced parallax with rotation for the image
      gsap.to(imageRef.current, {
        yPercent: 30,
        rotation: 3,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Improved overlay animation with color transition
      gsap.to(overlayRef.current, {
        opacity: 0.3,
        background: "linear-gradient(to left, rgba(0, 0, 0, 0), rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.4))",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Floating elements animation
      gsap.to(floatingRef.current.children, {
        y: -20,
        duration: 3,
        ease: "power2.inOut",
        stagger: {
          amount: 2,
          from: "random"
        },
        repeat: -1,
        yoyo: true,
      });

      // Continuous subtle rotation for decorative elements
      gsap.to(".decorative-circle", {
        rotation: 360,
        duration: 20,
        ease: "none",
        repeat: -1,
      });

    }, heroRef);

    // ScrollTrigger refresh for better performance
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50"
    >
      <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-2 h-full">
        {/* Left Side - Text Content */}
        <div
          ref={textRef}
          className="flex flex-col items-start justify-center px-6 sm:px-10 md:px-16 lg:px-24 z-20 relative"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-xl rounded-full mb-8 border border-green-200/50 shadow-lg">
            <span className="text-green-700 font-semibold text-sm tracking-wide flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Your Health Journey Begins Here
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight tracking-tight">
            Nourish Your Body<br />
            <span className="bg-gradient-to-r from-green-600 via-teal-500 to-emerald-600 bg-clip-text text-transparent">
              Thrive in Life
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-lg mb-12 leading-relaxed font-light">
            Discover vibrant, healthy recipes crafted with fresh ingredients to energize your body and uplift your spirit. 
            Start your delicious transformation today.
          </p>

          <div ref={ctaRef} className="flex gap-4 flex-wrap">
            <button className="group relative px-10 py-4 bg-gradient-to-r from-green-600 to-teal-500 text-white rounded-full font-bold text-lg overflow-hidden transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform-gpu">
              <span className="relative z-10 flex items-center">
                Explore Recipes
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-700 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-0 group-hover:scale-100 origin-center"></div>
            </button>
            <button className="group relative px-10 py-4 bg-white text-green-600 rounded-full font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-green-600/30 hover:border-green-600 hover:scale-105 flex items-center">
              <span className="relative z-10">Learn More</span>
              <div className="absolute inset-0 bg-green-100 opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full"></div>
            </button>
          </div>
        </div>

        {/* Right Side - Enhanced Image Section */}
        <div className="relative hidden lg:block">
          <div
            ref={imageRef}
            className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&q=85"
              alt="Healthy food"
              className="w-full h-full object-cover"
              style={{
                filter: "brightness(1.05) contrast(1.1) saturate(1.2)",
              }}
            />
            {/* Enhanced overlay with better gradient */}
            <div
              ref={overlayRef}
              className="absolute inset-0 bg-gradient-to-bl from-green-500/10 via-transparent to-teal-500/20"
            />
            
            {/* Floating decorative elements */}
            <div ref={floatingRef} className="absolute inset-0 pointer-events-none">
              <div className="absolute top-10 left-10 w-20 h-20 bg-white/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute top-20 right-10 w-16 h-16 bg-green-200/30 rounded-full blur-xl animate-pulse delay-500"></div>
              <div className="absolute bottom-20 left-20 w-24 h-24 bg-teal-200/20 rounded-full blur-xl animate-pulse delay-1000"></div>
              <div className="absolute bottom-10 right-20 w-12 h-12 bg-white/10 rounded-full blur-xl animate-pulse delay-1500"></div>
            </div>
          </div>
        </div>

        {/* Mobile Image Section */}
        <div className="lg:hidden relative w-full h-96 mt-8 mx-auto rounded-2xl overflow-hidden shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=85"
            alt="Healthy food"
            className="w-full h-full object-cover"
            style={{
              filter: "brightness(1.05) contrast(1.1) saturate(1.2)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-green-500/20 via-transparent to-transparent" />
        </div>
      </div>

      {/* Enhanced Decorative Elements */}
      <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center space-y-2">
          <div className="animate-bounce">
            <svg
              className="w-6 h-6 text-green-600 drop-shadow-lg"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
          <span className="text-xs text-green-600 font-medium tracking-wide">Scroll to explore</span>
        </div>
      </div>

      {/* Enhanced Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-green-300/10 to-teal-300/10 rounded-full blur-3xl decorative-circle"></div>
        <div className="absolute bottom-24 right-16 w-40 h-40 bg-gradient-to-r from-teal-200/10 to-emerald-200/10 rounded-full blur-3xl decorative-circle delay-1000"></div>
        <div className="absolute top-1/2 left-5 w-24 h-24 bg-green-100/5 rounded-full blur-2xl animate-ping"></div>
      </div>

      {/* Subtle border around the entire hero */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-3xl -m-1 animate-pulse"></div>
    </section>
  );
}