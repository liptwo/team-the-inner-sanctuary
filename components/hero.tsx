'use client'

import { Button } from '@/components/ui/button'
import { Download, Sparkles, ImageIcon } from 'lucide-react'

// === THAY ĐỔI ĐƯỜNG DẪN ẢNH HERO TẠI ĐÂY ===
const HERO_APP_IMAGE = '/assets/images/home.png' // Thay bằng đường dẫn ảnh app chính của bạn

export function Hero() {
  return (
    <section className='relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden'>
      {/* Animated background blobs */}
      <div className='absolute inset-0 overflow-hidden'>
        <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse' />
        <div
          className='absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/30 rounded-full blur-3xl animate-pulse'
          style={{ animationDelay: '1s' }}
        />
        <div
          className='absolute top-1/2 left-1/2 w-64 h-64 bg-pink-200/40 rounded-full blur-3xl animate-pulse'
          style={{ animationDelay: '2s' }}
        />
      </div>

      <div className='relative z-10 max-w-6xl mx-auto'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          {/* Nội dung bên trái */}
          <div className='text-center lg:text-left'>
            <div
              className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8'
              style={{ animation: 'bounce-soft 2s ease-in-out infinite' }}
            >
              <Sparkles
                className='w-4 h-4 text-primary'
                style={{ animation: 'spin-slow 3s linear infinite' }}
              />
              <span className='text-sm text-foreground/80 font-medium'>
                Ứng dụng ghi chú cảm xúc
              </span>
            </div>

            <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance'>
              <span
                className='inline-block text-foreground animate-fade-in'
                style={{ animationDelay: '0.2s' }}
              >
                Ghi lại
              </span>{' '}
              <span
                className='inline-block text-primary animate-fade-in'
                style={{ animationDelay: '0.4s' }}
              >
                cảm xúc
              </span>
              <br />
              <span
                className='inline-block text-foreground animate-fade-in'
                style={{ animationDelay: '0.6s' }}
              >
                mỗi ngày của bạn
              </span>
            </h1>

            <p
              className='text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed text-pretty animate-fade-in'
              style={{ animationDelay: '0.8s' }}
            >
              The Santary giúp bạn lưu giữ và khám phá những cảm xúc hàng ngày.
              Tìm kiếm nhanh, xem insights thông minh và sao lưu an toàn.
            </p>

            <div
              className='flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 animate-fade-in'
              style={{ animationDelay: '1s' }}
            >
              <Button
                size='lg'
                className='w-full sm:w-auto text-base px-8 py-6 gap-2 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300'
                asChild
              >
                <a
                  href='https://drive.google.com/drive/folders/1Wejv3BWFpkB_DWamFHjc87GiTami-I0n?usp=sharing'
                  // download='MoodJournal.apk'
                >
                  <Download className='w-5 h-5' />
                  Tải APK ngay
                </a>
              </Button>
              <Button
                variant='outline'
                size='lg'
                className='w-full sm:w-auto text-base px-8 py-6 bg-transparent hover:bg-primary/10 hover:scale-105 transition-all duration-300 border-primary/30'
                asChild
              >
                <a href='#features'>Khám phá tính năng</a>
              </Button>
            </div>

            <p
              className='mt-6 text-sm text-muted-foreground animate-fade-in'
              style={{ animationDelay: '1.2s' }}
            >
              Miễn phí hoàn toàn - Android 7.0+
            </p>
          </div>

          {/* Ảnh điện thoại bên phải */}
          <div
            className='flex justify-center lg:justify-end animate-fade-in'
            style={{ animationDelay: '1s' }}
          >
            <div
              className='relative'
              style={{ animation: 'float-phone 4s ease-in-out infinite' }}
            >
              {/* Hiệu ứng glow */}
              <div className='absolute -inset-4 bg-gradient-to-br from-primary/30 via-accent/20 to-pink-200/40 rounded-[3rem] blur-2xl' />

              {/* Khung điện thoại */}
              <div className='relative w-full h-[450px] md:h-[520px] bg-card rounded-[2.5rem] rounded-xl overflow-hidden border-4 border-foreground/10 shadow-2xl shadow-primary/20 '>
                {/* Notch */}
                <div className='absolute top-3   h-1.5 bg-foreground/15 rounded-full z-10' />

                {HERO_APP_IMAGE ? (
                  // Hiển thị ảnh nếu có
                  <img
                    src={HERO_APP_IMAGE || '/placeholder.svg'}
                    alt='The Santary App'
                    className='w-full h-full object-cover'
                  />
                ) : (
                  // Placeholder dễ thương
                  <div className='h-full bg-gradient-to-br from-primary/20 via-accent/20 to-pink-200/30 p-4 flex flex-col'>
                    <div className='w-12 h-1 bg-foreground/20 rounded-full mx-auto mb-6 mt-4' />

                    {/* Placeholder với hướng dẫn */}
                    <div className='flex-1 flex flex-col items-center justify-center'>
                      <div
                        className='w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center mb-4'
                        style={{
                          animation: 'bounce-soft 2s ease-in-out infinite'
                        }}
                      >
                        <ImageIcon className='w-10 h-10 text-primary/50' />
                      </div>
                      <p className='text-sm text-muted-foreground text-center px-4'>
                        Thêm ảnh app tại
                      </p>
                      <code className='text-xs text-primary/70 mt-1 px-2 py-1 bg-primary/10 rounded'>
                        hero.tsx
                      </code>
                    </div>

                    {/* Các ghi chú mẫu */}
                    <div className='space-y-2 mt-auto'>
                      <div className='bg-card/80 rounded-xl p-3 backdrop-blur'>
                        <div className='flex items-center gap-2 mb-1'>
                          <span className='text-base'>Vui vẻ</span>
                          <span className='text-xs text-muted-foreground'>
                            Hôm nay
                          </span>
                        </div>
                        <div className='text-xs text-muted-foreground'>
                          Một ngày tuyệt vời!
                        </div>
                      </div>
                      <div className='bg-card/80 rounded-xl p-3 backdrop-blur'>
                        <div className='flex items-center gap-2 mb-1'>
                          <span className='text-base'>Bình yên</span>
                          <span className='text-xs text-muted-foreground'>
                            Hôm qua
                          </span>
                        </div>
                        <div className='text-xs text-muted-foreground'>
                          Thật thư giãn...
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Các vật trang trí xung quanh */}
              <div
                className='absolute -top-4 -right-4 w-24 h-12 bg-accent/30 rounded-full flex items-center justify-center'
                style={{ animation: 'float-element 3s ease-in-out infinite' }}
              >
                <span className='text-lg'>Tuyệt vời</span>
              </div>
              <div
                className='absolute -bottom-2 -left-4 w-18 h-10 bg-primary/30 rounded-full flex items-center justify-center'
                style={{
                  animation: 'float-element 3.5s ease-in-out infinite',
                  animationDelay: '1s'
                }}
              >
                <span className='text-base'>Thú vị</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-phone {
          0%,
          100% {
            transform: translateY(0) rotate(-1deg);
          }
          50% {
            transform: translateY(-12px) rotate(1deg);
          }
        }

        @keyframes float-element {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes bounce-soft {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  )
}
