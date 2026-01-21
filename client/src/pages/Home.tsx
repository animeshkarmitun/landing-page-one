import { useEffect, useState } from 'react';
import Canvas3D from '@/components/Canvas3D';
import AnimatedText from '@/components/AnimatedText';
import ScrollCounter from '@/components/ScrollCounter';
import CursorTracker from '@/components/CursorTracker';

/**
 * Home Page
 * Design: Minimalist Brutalism with Kinetic Energy
 * - Black background with neon cyan accents
 * - Kinetic typography and scroll-driven animations
 * - Three.js canvas for interactive visual effects
 * - Scroll-triggered animations and interactive elements
 */

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <CursorTracker />
      {/* Hero Section with Canvas */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Three.js Canvas Background */}
        <div className="absolute inset-0 w-full h-full">
          <Canvas3D />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="mb-4">
            <AnimatedText
              text="LUSION"
              className="kinetic-text text-6xl md:text-8xl font-bold tracking-widest"
              delay={100}
              stagger={40}
            />
          </div>

          <p className="text-lg md:text-2xl font-light tracking-wide mb-8 text-gray-300">
            Realise Your Creative Ideas
          </p>
          <p className="text-sm md:text-base tracking-widest text-gray-500 mb-12">
            SCROLL TO EXPLORE
          </p>

          {/* Animated Arrow */}
          <div className="flex justify-center">
            <div
              className="text-2xl text-cyan-400"
              style={{
                animation: 'bounce 2s infinite',
              }}
            >
              ↓
            </div>
          </div>
        </div>

        {/* Scan Lines Effect */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(0, 255, 255, 0.03) 0px, rgba(0, 255, 255, 0.03) 1px, transparent 1px, transparent 2px)',
            zIndex: 5,
          }}
        />
      </section>

      {/* About Section */}
      <section className="relative w-full min-h-screen bg-black px-4 py-20 flex items-center justify-center border-t border-gray-800">
        <div className="max-w-4xl">
          <AnimatedText
            text="BEYOND VISIONS"
            className="kinetic-text text-5xl md:text-7xl font-bold mb-12 tracking-widest"
            delay={0}
            stagger={30}
          />

          <div className="space-y-6 text-gray-300 leading-relaxed">
            <p className="text-lg">
              Lusion is a digital production studio that brings your ideas to life through
              visually captivating designs and interactive experiences.
            </p>
            <p className="text-lg">
              With our talented team, we push the boundaries by solving complex problems,
              delivering tailored solutions that exceed expectations and engage audiences.
            </p>
            <p className="text-lg">
              At Lusion, we don't follow trends for the sake of it. We believe in a different
              approach - one that's centered around you, your audience, and the art of creating
              a memorable, personalized experience.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="kinetic-text text-4xl font-bold text-cyan-400 mb-2">
                <ScrollCounter end={50} duration={2000} suffix="+" />
              </div>
              <p className="text-sm text-gray-500">PROJECTS</p>
            </div>
            <div className="text-center">
              <div className="kinetic-text text-4xl font-bold text-cyan-400 mb-2">
                <ScrollCounter end={15} duration={2000} suffix="+" />
              </div>
              <p className="text-sm text-gray-500">YEARS</p>
            </div>
            <div className="text-center">
              <div className="kinetic-text text-4xl font-bold text-cyan-400 mb-2">
                <ScrollCounter end={100} duration={2000} suffix="%" />
              </div>
              <p className="text-sm text-gray-500">QUALITY</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="relative w-full min-h-screen bg-black px-4 py-20 flex flex-col items-center justify-center border-t border-gray-800">
        <AnimatedText
          text="FEATURED WORK"
          className="kinetic-text text-5xl md:text-7xl font-bold mb-20 tracking-widest"
          delay={0}
          stagger={30}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl w-full">
          {/* Project Card 1 */}
          <div className="group cursor-pointer transform transition-all duration-300 hover:scale-105">
            <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-black aspect-video mb-4 border border-gray-700 hover:border-cyan-400 transition-all duration-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full flex items-center justify-center text-gray-600 group-hover:text-cyan-400 transition-colors">
                  <span className="text-sm">PROJECT 01</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <h3 className="kinetic-text text-xl font-bold tracking-wider mb-2 group-hover:text-cyan-400 transition-colors">
              Web • Design • Development • 3D
            </h3>
            <p className="text-gray-500 text-sm">
              Devin AI - Interactive 3D Experience
            </p>
          </div>

          {/* Project Card 2 */}
          <div className="group cursor-pointer transform transition-all duration-300 hover:scale-105">
            <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-black aspect-video mb-4 border border-gray-700 hover:border-cyan-400 transition-all duration-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full flex items-center justify-center text-gray-600 group-hover:text-cyan-400 transition-colors">
                  <span className="text-sm">PROJECT 02</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <h3 className="kinetic-text text-xl font-bold tracking-wider mb-2 group-hover:text-cyan-400 transition-colors">
              Concept • 3D Illustration • Mograph
            </h3>
            <p className="text-gray-500 text-sm">
              Porsche - Dynamic Visual Identity
            </p>
          </div>

          {/* Project Card 3 */}
          <div className="group cursor-pointer transform transition-all duration-300 hover:scale-105">
            <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-black aspect-video mb-4 border border-gray-700 hover:border-cyan-400 transition-all duration-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full flex items-center justify-center text-gray-600 group-hover:text-cyan-400 transition-colors">
                  <span className="text-sm">PROJECT 03</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <h3 className="kinetic-text text-xl font-bold tracking-wider mb-2 group-hover:text-cyan-400 transition-colors">
              Web • Design • Development • 3D
            </h3>
            <p className="text-gray-500 text-sm">
              Synthetic Humans - Immersive Web
            </p>
          </div>

          {/* Project Card 4 */}
          <div className="group cursor-pointer transform transition-all duration-300 hover:scale-105">
            <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-black aspect-video mb-4 border border-gray-700 hover:border-cyan-400 transition-all duration-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full flex items-center justify-center text-gray-600 group-hover:text-cyan-400 transition-colors">
                  <span className="text-sm">PROJECT 04</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <h3 className="kinetic-text text-xl font-bold tracking-wider mb-2 group-hover:text-cyan-400 transition-colors">
              Web • Design • Development • 3D • Web3
            </h3>
            <p className="text-gray-500 text-sm">
              Space - NFT Experience Platform
            </p>
          </div>
        </div>

        <button className="mt-20 kinetic-text px-8 py-4 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 tracking-wider transform hover:scale-110">
          SEE ALL PROJECTS
        </button>
      </section>

      {/* CTA Section */}
      <section className="relative w-full min-h-screen bg-black px-4 py-20 flex items-center justify-center border-t border-gray-800">
        <div className="max-w-4xl text-center">
          <AnimatedText
            text="IS YOUR BIG IDEA READY TO GO WILD?"
            className="kinetic-text text-6xl md:text-8xl font-bold mb-12 tracking-widest"
            delay={0}
            stagger={25}
          />

          <p className="text-xl text-gray-400 mb-12">
            Let's work together to bring your vision to life
          </p>
          <button className="kinetic-text px-12 py-6 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 tracking-wider text-lg transform hover:scale-110">
            LET'S TALK
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative w-full bg-black border-t border-gray-800 px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Contact Info */}
            <div>
              <h3 className="kinetic-text text-sm font-bold tracking-wider mb-4">
                CONTACT
              </h3>
              <p className="text-gray-500 text-sm mb-2">
                Suite 2, 9 Marsh Street
              </p>
              <p className="text-gray-500 text-sm mb-4">
                Bristol, BS1 4AA, United Kingdom
              </p>
              <a href="mailto:hello@lusion.co" className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors">
                hello@lusion.co
              </a>
            </div>

            {/* Business */}
            <div>
              <h3 className="kinetic-text text-sm font-bold tracking-wider mb-4">
                BUSINESS
              </h3>
              <a href="mailto:business@lusion.co" className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors">
                business@lusion.co
              </a>
            </div>

            {/* Social */}
            <div>
              <h3 className="kinetic-text text-sm font-bold tracking-wider mb-4">
                FOLLOW
              </h3>
              <div className="flex gap-4">
                <a href="#" className="text-gray-500 hover:text-cyan-400 text-sm transition-colors">
                  Twitter
                </a>
                <a href="#" className="text-gray-500 hover:text-cyan-400 text-sm transition-colors">
                  Instagram
                </a>
                <a href="#" className="text-gray-500 hover:text-cyan-400 text-sm transition-colors">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-800 pt-8 text-center text-gray-600 text-xs">
            <p>©2025 LUSION Creative Studio. Built with ❤️</p>
          </div>
        </div>
      </footer>

      {/* Scan Lines Effect */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0, 255, 255, 0.03) 0px, rgba(0, 255, 255, 0.03) 1px, transparent 1px, transparent 2px)',
          zIndex: 1,
        }}
      />
    </div>
  );
}
