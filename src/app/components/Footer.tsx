import Image from "next/image";
import KreaLogo from "@/assets/images/krea_logo_img.jpeg";
import { Mountain } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black/80 px-6 py-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
      <div className="text-2xl text-white-neutral flex gap-3 items-center justify-center md:justify-start">
        <Image
          src={KreaLogo}
          alt="Krea Logo"
          width={40}
          height={40}
          className="rounded-sm"
        />
        <p>Krea AI</p>
      </div>

      {/* Right section */}
      <div className="text-white-neutral flex items-center gap-2 md:flex-row md:gap-3">
        <p className="text-lg md:text-2xl">curated by</p>
        <div className="flex items-center gap-2">
          <Mountain className="text-white-neutral w-5 h-5 md:w-6 md:h-6" />
          <p className="text-xl md:text-3xl">Mobbin</p>
        </div>
      </div>
    </footer>
  );
}
