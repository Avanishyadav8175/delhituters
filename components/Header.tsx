'use client'

import { Menu, Phone, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
  ]

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2 md:py-1">

          {/* Logo with Phone Numbers Below */}
          <Link href="/" className="flex flex-col items-start flex-shrink-0">
            <div className="text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-bold text-red-600 whitespace-nowrap">
              DelhiTutors.com
            </div>

            {/* Phone numbers - Always below logo */}
            <div className="text-xs sm:text-sm md:text-base text-red-600 font-semibold mt-1 whitespace-nowrap">
              <a href="tel:+919810120514" className="hover:underline mr-3">
                +91-9810120514
              </a>
              <a href="tel:+919899719044" className="hover:underline">
                +91-9899719044
              </a>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 flex-shrink-0">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200 whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
            <a
              href="https://share.google/iwM9l5lSxulrzuufT"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 whitespace-nowrap"
              title="Review us on Google"
            >
              <span>⭐</span>
              <span>Reviews</span>
            </a>
            <Link
              href="/contact"
              className="btn-primary px-4 py-2 whitespace-nowrap"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile/Tablet menu button */}
          <div className="flex items-center space-x-2 lg:hidden flex-shrink-0">
            <a
              href="tel:+919810120514"
              className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
              title="Call us"
            >
              <Phone size={20} />
            </a>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-md transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t bg-white">
            <div className="py-4 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-gray-50 font-medium transition-colors rounded-md mx-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <a
                href="https://share.google/iwM9l5lSxulrzuufT"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 px-4 py-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 font-medium transition-colors rounded-md mx-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <span>⭐</span>
                <span>Review Us on Google</span>
              </a>

              <div className="px-6 pt-4">
                <Link
                  href="/contact"
                  className="btn-primary block text-center w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}