import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border bg-card/50">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Heart className="w-4 h-4 text-primary fill-primary" />
          </div>
          <span className="font-semibold text-foreground">The Santary</span>
        </div>
        <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
          Được tạo với{" "}
          <Heart className="w-3 h-3 text-primary fill-primary inline" /> tại
          Việt Nam
        </p>
        <p className="text-muted-foreground/60 text-xs mt-2">
          2025 The Santary. Mọi quyền được bảo lưu.
        </p>
      </div>
    </footer>
  );
}
