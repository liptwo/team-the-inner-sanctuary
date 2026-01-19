'use client'

import { ImageIcon, Sparkles } from 'lucide-react'

// === THAY ĐỔI ĐƯỜNG DẪN ẢNH TẠI ĐÂY ===
const screenshots = [
  {
    id: 1,
    // Thay đường dẫn ảnh tại đây
    src: '/assets/images/home.png',
    alt: 'Màn hình chính',
    label: 'Trang chủ'
  },
  {
    id: 2,
    // Thay đường dẫn ảnh tại đây
    src: '/assets/images/edit_note.png',
    alt: 'Ghi chú cảm xúc',
    label: 'Ghi chú'
  },
  {
    id: 3,
    // Thay đường dẫn ảnh tại đây
    src: '/assets/images/insight.png',
    alt: 'Insights thống kê',
    label: 'Insights'
  },
  {
    id: 4,
    // Thay đường dẫn ảnh tại đây
    src: '/assets/images/settings.png',
    alt: 'Cài đặt ứng dụng',
    label: 'Cài đặt'
  }
]

export function AppScreenshots() {
  return (
    <section className='py-24 px-4 relative overflow-hidden'>
      {/* Trang trí nền */}
      <div className='absolute top-1/4 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl' />
      <div className='absolute bottom-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl' />

      <div className='max-w-6xl mx-auto relative z-10'>
        <div className='text-center mb-16'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4'>
            <Sparkles className='w-4 h-4 text-primary' />
            <span className='text-sm text-foreground/80 font-medium'>
              Giao diện xinh xắn
            </span>
          </div>
          <h2 className='text-3xl md:text-4xl font-bold mb-4 text-foreground'>
            Khám phá ứng dụng
          </h2>
          <p className='text-muted-foreground text-lg max-w-2xl mx-auto'>
            Trải nghiệm giao diện thân thiện, dễ sử dụng và đầy màu sắc
          </p>
        </div>

        {/* Screenshot grid với hiệu ứng lơ lửng */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'>
          {screenshots.map((screenshot, index) => (
            <div
              key={screenshot.id}
              className='group relative'
              style={{
                animation: `float-card 4s ease-in-out infinite`,
                animationDelay: `${index * 0.5}s`
              }}
            >
              {/* Hiệu ứng glow */}
              <div className='absolute -inset-2 bg-gradient-to-br from-primary/20 via-accent/20 to-pink-200/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500' />

              {/* Khung điện thoại */}
              <div className='relative bg-card rounded-3xl border-4 border-foreground/10 shadow-xl overflow-hidden aspect-[9/16] group-hover:shadow-2xl group-hover:shadow-primary/20 group-hover:-translate-y-2 transition-all duration-500'>
                {/* Notch */}
                <div className='absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-foreground/10 rounded-full z-10' />

                {screenshot.src ? (
                  // Hiển thị ảnh nếu có đường dẫn
                  <img
                    src={screenshot.src || '/placeholder.svg'}
                    alt={screenshot.alt}
                    className='w-full h-full object-cover'
                  />
                ) : (
                  // Placeholder dễ thương khi chưa có ảnh
                  <div className='w-full h-full bg-gradient-to-br from-primary/10 via-accent/10 to-pink-100/50 flex flex-col items-center justify-center p-4'>
                    <div
                      className='w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-primary/20 flex items-center justify-center mb-4'
                      style={{
                        animation: 'bounce-soft 2s ease-in-out infinite'
                      }}
                    >
                      <ImageIcon className='w-8 h-8 md:w-10 md:h-10 text-primary/60' />
                    </div>
                    <p className='text-sm text-muted-foreground text-center'>
                      Thêm ảnh tại đây
                    </p>
                    <p className='text-xs text-muted-foreground/60 mt-1'>
                      {screenshot.alt}
                    </p>
                  </div>
                )}
              </div>

              {/* Nhãn */}
              <div className='mt-4 text-center'>
                <span className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border text-sm font-medium text-foreground shadow-sm'>
                  <span
                    className='w-2 h-2 rounded-full bg-primary'
                    style={{
                      animation: 'pulse 2s ease-in-out infinite'
                    }}
                  />
                  {screenshot.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Hướng dẫn thêm ảnh */}
        <div className='mt-12 text-center'>
          <div className='inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-card border border-dashed border-primary/30 text-muted-foreground'>
            <ImageIcon className='w-5 h-5 text-primary/60' />
            <span className='text-sm'>
              Mẹo: Thay đường dẫn ảnh trong file{' '}
              <code className='px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-mono'>
                app-screenshots.tsx
              </code>
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-card {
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
            transform: scale(1.1);
          }
        }
      `}</style>
    </section>
  )
}
