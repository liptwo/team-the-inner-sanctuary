"use client";

import { Heart, Search, Moon, BarChart3, Cloud, Shield } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Ghi chú cảm xúc",
    description:
      "Lưu lại những khoảnh khắc cảm xúc của bạn một cách dễ dàng với giao diện đơn giản và trực quan.",
    color: "text-pink-500",
    bgColor: "bg-pink-100",
  },
  {
    icon: Search,
    title: "Tìm kiếm nhanh",
    description:
      "Tìm kiếm lại những ghi chú cũ chỉ trong vài giây với công cụ tìm kiếm thông minh.",
    color: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    icon: Moon,
    title: "Chế độ tối",
    description:
      "Bảo vệ mắt của bạn với chế độ tối, hoàn hảo cho việc ghi chú ban đêm.",
    color: "text-indigo-500",
    bgColor: "bg-indigo-100",
  },
  {
    icon: BarChart3,
    title: "Insights thông minh",
    description:
      "Hiểu rõ hơn về xu hướng cảm xúc của bạn qua các biểu đồ và thống kê chi tiết.",
    color: "text-emerald-500",
    bgColor: "bg-emerald-100",
  },
  {
    icon: Cloud,
    title: "Sao lưu an toàn",
    description:
      "Dữ liệu của bạn được sao lưu tự động, không lo mất mát khi chuyển thiết bị.",
    color: "text-cyan-500",
    bgColor: "bg-cyan-100",
  },
  {
    icon: Shield,
    title: "Bảo mật riêng tư",
    description:
      "Cảm xúc của bạn là riêng tư. Chúng tôi không thu thập hay chia sẻ dữ liệu cá nhân.",
    color: "text-amber-500",
    bgColor: "bg-amber-100",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Tính năng nổi bật
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Mọi thứ bạn cần để ghi lại và khám phá hành trình cảm xúc của mình
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-500"
              style={{
                animation: `fade-up 0.6s ease-out forwards`,
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
              }}
            >
              <div
                className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
              >
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
