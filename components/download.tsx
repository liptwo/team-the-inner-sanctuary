'use client'

import { Button } from '@/components/ui/button'
import {
  Download,
  Smartphone,
  CheckCircle2,
  Sparkles,
  ImageIcon
} from 'lucide-react'

const requirements = [
  'Android 7.0 trở lên',
  'Dung lượng: ~30MB',
  'Không cần đăng nhập',
  'Miễn phí hoàn toàn'
]

// === THAY ĐỔI ĐƯỜNG DẪN ẢNH ICON APP TẠI ĐÂY ===
const APP_ICON_IMAGE = '/assets/images/logo.png' // Thay bằng đường dẫn icon app của bạn

export function DownloadSection() {
  return (
    <section id='download' className='py-24 px-4 relative overflow-hidden'>
      {/* Background decorations */}
      <div className='absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2' />
      <div className='absolute top-1/2 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-x-1/2' />

      <div className='max-w-4xl mx-auto relative z-10'>
        <div className='relative rounded-3xl bg-gradient-to-br from-primary/10 via-accent/10 to-pink-100/50 border border-primary/20 p-8 md:p-12 overflow-hidden shadow-xl'>
          {/* Sparkle decorations */}
          <Sparkles className='absolute top-6 right-6 w-6 h-6 text-primary/40 animate-pulse' />
          <Sparkles
            className='absolute bottom-6 left-6 w-5 h-5 text-accent/40 animate-pulse'
            style={{ animationDelay: '0.5s' }}
          />
          <Sparkles
            className='absolute top-1/2 right-1/4 w-4 h-4 text-pink-400/40 animate-pulse'
            style={{ animationDelay: '1s' }}
          />

          <div className='relative z-10 flex flex-col lg:flex-row items-center gap-8'>
            <div className='flex-1 text-center lg:text-left'>
              <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/80 backdrop-blur text-primary text-sm mb-4 border border-primary/20'>
                <Smartphone className='w-4 h-4' />
                Android App
              </div>

              <h2 className='text-3xl md:text-4xl font-bold mb-4 text-foreground'>
                Tải The Santary ngay
              </h2>

              <p className='text-muted-foreground mb-6 leading-relaxed text-lg'>
                Bắt đầu hành trình ghi lại cảm xúc của bạn ngay hôm nay. Hoàn
                toàn miễn phí, không quảng cáo.
              </p>

              <ul className='space-y-3 mb-8'>
                {requirements.map((req, index) => (
                  <li
                    key={req}
                    className='flex items-center gap-3 text-foreground/80 justify-center lg:justify-start'
                    style={{
                      animation: 'slide-in 0.5s ease-out forwards',
                      animationDelay: `${index * 0.1}s`,
                      opacity: 0
                    }}
                  >
                    <div className='w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center'>
                      <CheckCircle2 className='w-3 h-3 text-primary' />
                    </div>
                    {req}
                  </li>
                ))}
              </ul>

              <Button
                size='lg'
                className='text-base px-10 py-7 gap-2 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300 rounded-xl'
                asChild
              >
                <a
                  href='https://drive.google.com/drive/folders/1Wejv3BWFpkB_DWamFHjc87GiTami-I0n?usp=sharing'
                  // download='MoodJournal.apk'
                >
                  <Download className='w-5 h-5' />
                  Tải file APK
                </a>
              </Button>
            </div>

            <div className='flex-shrink-0'>
              <div
                className='relative'
                style={{ animation: 'float 4s ease-in-out infinite' }}
              >
                {/* Glow effect */}
                <div className='absolute inset-0 bg-primary/20 rounded-3xl blur-2xl scale-110' />

                <div className='relative w-52 h-52 md:w-64 md:h-64 rounded-3xl bg-card border-2 border-primary/20 shadow-2xl flex items-center justify-center overflow-hidden'>
                  <div className='absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5' />
                  <div className='text-center relative z-10'>
                    {APP_ICON_IMAGE ? (
                      <img
                        src={APP_ICON_IMAGE || '/placeholder.svg'}
                        alt='The Santary Icon'
                        className='w-20 h-20 md:w-24 md:h-24 mx-auto rounded-2xl mb-3 shadow-lg object-cover'
                        style={{
                          animation: 'pulse-soft 2s ease-in-out infinite'
                        }}
                      />
                    ) : (
                      <div
                        className='w-20 h-20 md:w-24 md:h-24 mx-auto rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 flex flex-col items-center justify-center mb-3 shadow-lg'
                        style={{
                          animation: 'pulse-soft 2s ease-in-out infinite'
                        }}
                      >
                        <ImageIcon className='w-8 h-8 text-primary/50 mb-1' />
                        <span className='text-[10px] text-primary/50'>
                          Thêm icon
                        </span>
                      </div>
                    )}
                    <span className='text-foreground font-semibold text-lg'>
                      The Santary
                    </span>
                    <p className='text-muted-foreground text-sm mt-1'>v1.0.0</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse-soft {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
      `}</style>
    </section>
  )
}
