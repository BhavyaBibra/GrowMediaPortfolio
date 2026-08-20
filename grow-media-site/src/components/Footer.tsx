import Image from "next/image";
import { CONTACT } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-navy border-t border-white/10 py-10">
      <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-6">
        <Image
          src="/logos/grow-media.png"
          alt="Grow Media"
          width={120}
          height={60}
          className="h-8 w-auto opacity-90"
        />
        <div className="text-xs text-white/40 text-center sm:text-right">
          <div>&copy; {new Date().getFullYear()} Grow Media. All rights reserved.</div>
          <div className="mt-1">
            {CONTACT.email} &middot; {CONTACT.phone}
          </div>
        </div>
      </div>
    </footer>
  );
}
