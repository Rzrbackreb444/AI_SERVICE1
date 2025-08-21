import { Link } from "wouter";
import maaLogo from '@assets/maa logo 1_1755754876644.png';

export default function Navigation() {
  return (
    <nav className="flex items-center justify-between">
      <Link href="/" className="flex items-center gap-3 text-2xl font-bold text-white hover:text-pink-400 transition-colors">
        <img src={maaLogo} alt="MeetAnAmerican" className="h-8 w-8 rounded-full" />
        MeetAnAmerican
      </Link>
      <div className="flex items-center space-x-6">
        <Link href="/meetanamerican" className="text-white hover:text-pink-400 transition-colors font-bold">
          💕 Dating
        </Link>
        <Link href="/pricing" className="text-white hover:text-pink-400 transition-colors font-bold">
          Premium
        </Link>
        <Link href="/servicetech-demo" className="text-white/60 hover:text-white/80 transition-colors text-sm">
          Service Tech
        </Link>
      </div>
    </nav>
  );
}