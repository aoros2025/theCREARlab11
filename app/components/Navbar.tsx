'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShow(false);
      } else {
        setShow(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-blue-100 via-green-100 to-pink-100 shadow-md transition-transform duration-300 ${
        show ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* ===== Logo Section ===== */}
        <Link href="/" className="flex items-center space-x-3 group">
          <img
            src="/images/CREAR_Logo.png"
            alt="CREAR Lab Logo"
            className="w-14 h-14 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-lg font-semibold text-gray-800 group-hover:text-gray-900 transition">
            CREAR Lab
          </span>
        </Link>

        {/* ===== Navigation Links ===== */}
        <div className="flex space-x-8 text-gray-800 font-medium">
          <Link href="/">Home</Link>
          <Link href="/people">People</Link>
          <Link href="/research">Research</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
