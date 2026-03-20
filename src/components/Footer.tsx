import { Instagram, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-2xl font-bold tracking-tighter text-white">
          JENNA<span className="text-purple-500">.</span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="https://www.instagram.com/jennaortega?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-purple-400 transition-colors">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="#" className="text-zinc-500 hover:text-purple-400 transition-colors">
            <Twitter className="w-6 h-6" />
          </a>
          <a href="#" className="text-zinc-500 hover:text-purple-400 transition-colors">
            <Youtube className="w-6 h-6" />
          </a>
        </div>
        
        <div className="text-zinc-500 text-sm flex flex-col md:items-end items-center gap-1">
          <span>&copy; {new Date().getFullYear()} Jenna Ortega Fan Site. All rights reserved.</span>
          <span className="text-zinc-600 font-mono text-xs uppercase tracking-widest">Created by Mont</span>
        </div>
      </div>
    </footer>
  );
}
