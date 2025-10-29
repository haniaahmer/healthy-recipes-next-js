import { useEffect, useRef } from "react";

export default function AboutSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    // Import GSAP dynamically
    const loadGSAP = async () => {
      const gsapModule = await import('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js');
      const ScrollTriggerModule = await import('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js');
      
      const gsap = gsapModule.default || gsapModule;
      const ScrollTrigger = ScrollTriggerModule.default || ScrollTriggerModule.ScrollTrigger;
      
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // Heading animation
        gsap.from(headingRef.current, {
          opacity: 0,
          y: 60,
          duration: 1.2,
          ease: "bounce.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        // Text animation
        gsap.from(textRef.current, {
          opacity: 0,
          y: 40,
          duration: 1,
          delay: 0.3,
          ease: "back.out(1.6)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        // Card animation
        gsap.from(cardRef.current.children, {
          opacity: 0,
          scale: 0.85,
          y: 50,
          duration: 1,
          stagger: 0.25,
          ease: "elastic.out(1.2, 0.5)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom top",
            toggleActions: "play complete complete none",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    };

    loadGSAP();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-20 bg-gradient-to-b from-green-50 via-green-100 to-teal-50 overflow-hidden"
    >
      {/* Decorative Background Circles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-5 left-5 w-24 h-24 bg-pink-200/30 rounded-full filter blur-2xl animate-pulse"></div>
        <div className="absolute bottom-5 right-5 w-28 h-28 bg-teal-200/30 rounded-full filter blur-2xl animate-pulse" style={{ animationDelay: '700ms' }}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-200/30 rounded-full filter blur-xl animate-bounce-slow"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 sm:px-8 md:px-12">
        {/* Heading & Text */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2
            ref={headingRef}
            className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-teal-400 mb-6 font-cute"
          >
            Why Eat Yummy & Healthy? 
          </h2>
          <p
            ref={textRef}
            className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium"
          >
            Tasty, healthy food makes your heart happy, your body strong, and
            your smile big! Dive into our cute recipes full of love and flavor!
            
          </p>
        </div>

        {/* Feature Cards */}
        <div
          ref={cardRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {/* Card 1 */}
          <div className="group relative p-6 bg-white rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border border-pink-100/30 backdrop-blur-md">
            <div className="absolute inset-0 bg-pink-300/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
            <div className="relative flex items-center justify-center w-14 h-14 mb-4 mx-auto bg-pink-100 rounded-full animate-wiggle">
              <svg
                className="w-7 h-7 text-pink-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 font-cute">
              Happy Energy
            </h3>
            <p className="text-gray-500 text-sm">
              Yummy meals keep you bouncing all day! ⚡️
            </p>
          </div>

          {/* Card 2 */}
          <div className="group relative p-6 bg-white rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border border-teal-100/30 backdrop-blur-md">
            <div className="absolute inset-0 bg-teal-300/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
            <div className="relative flex items-center justify-center w-14 h-14 mb-4 mx-auto bg-teal-100 rounded-full animate-wiggle">
              <svg
                className="w-7 h-7 text-teal-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 font-cute">
              Big Smiles
            </h3>
            <p className="text-gray-500 text-sm">
              Healthy bites make your heart giggle! 😊
            </p>
          </div>

          {/* Card 3 */}
          <div className="group relative p-6 bg-white rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border border-yellow-100/30 backdrop-blur-md">
            <div className="absolute inset-0 bg-yellow-300/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
            <div className="relative flex items-center justify-center w-14 h-14 mb-4 mx-auto bg-yellow-100 rounded-full animate-wiggle">
              <svg
                className="w-7 h-7 text-yellow-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 016.364 0 4.5 4.5 0 010 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 font-cute">
              Super Strong
            </h3>
            <p className="text-gray-500 text-sm">
              Tasty foods make you feel like a superhero! 💪
            </p>
          </div>
        </div>
      </div>

      {/* Custom Cute Animations */}
      <style jsx>{`
        @keyframes wiggle {
          0% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(3deg);
          }
          75% {
            transform: rotate(-3deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }
        .animate-wiggle {
          animation: wiggle 2s ease-in-out infinite;
        }
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        .font-cute {
          font-family: "Comic Sans MS", "Chalkboard SE", "Marker Felt",
            sans-serif;
        }
      `}</style>
    </section>
  );
}