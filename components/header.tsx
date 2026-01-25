'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Download, Menu, X, Heart } from 'lucide-react'

const navItems = [
  { label: 'Tính năng', href: '#features' },
  { label: 'Ảnh app', href: '#screenshots' },
  { label: 'Tải về', href: '#download' }
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-lg border-b border-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className='max-w-6xl mx-auto px-4'>
        <div className='flex items-center justify-between h-16'>
          <img
            // href='/assets/logo.png'
            src='/assets/images/logo.png'
            alt='The Santary Logo'
            className='w-10 h-10 scale-125 text-primary rounded-full object-contain'
          />
          <span className='font-bold text-foreground text-lg'>The Santary</span>

          {/* Desktop nav */}
          <nav className='hidden md:flex items-center gap-8'>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className='text-muted-foreground hover:text-primary transition-colors relative group'
              >
                {item.label}
                <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300' />
              </a>
            ))}
            <Button
              size='sm'
              className='gap-2 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:scale-105 transition-all duration-300'
              asChild
            >
              <a
                href='https://drive.google.com/drive/folders/1Wejv3BWFpkB_DWamFHjc87GiTami-I0n?usp=sharing'
                // download='MoodJournal.apk'
              >
                <Download className='w-4 h-4' />
                Tải APK
              </a>
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            type='button'
            className='md:hidden p-2 text-foreground hover:bg-primary/10 rounded-lg transition-colors'
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className='w-6 h-6' />
            ) : (
              <Menu className='w-6 h-6' />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className='py-4 border-t border-border flex flex-col gap-2'>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className='text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all py-3 px-4 rounded-lg'
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button className='gap-2 w-full mt-2' asChild>
              <a href='https://drive.google.com/drive/folders/1Wejv3BWFpkB_DWamFHjc87GiTami-I0n?usp=sharing'>
                <Download className='w-4 h-4' />
                Tải APK
              </a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
