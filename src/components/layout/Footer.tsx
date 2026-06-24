import Link from "next/link";
import { Brain, Twitter, Linkedin, Github, Mail, CheckCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-eb-dark border-t border-white/5 pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-eb-purple flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">ELOYBRAIN</span>
            </Link>
            <h3 className="text-xl font-bold text-white mb-6 leading-tight">
              Learn, Build, & Shape <br /> the AI Revolution.
            </h3>
            <div className="flex items-center gap-4">
              <Twitter className="text-slate-500 hover:text-eb-lime cursor-pointer w-5 h-5" />
              <Linkedin className="text-slate-500 hover:text-eb-lime cursor-pointer w-5 h-5" />
              <Github className="text-slate-500 hover:text-eb-lime cursor-pointer w-5 h-5" />
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-slate-500 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-white transition-colors">Intelligence</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-white transition-colors">Our Best Way</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-slate-500 hover:text-white transition-colors">FAQ&apos;s</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-white transition-colors">Help Center</Link></li>
            </ul>
          </div>

          {/* Contact Check */}
          <div>
             <h4 className="text-white font-bold mb-6">Contact Us</h4>
             <ul className="space-y-4">
                <li className="flex items-center gap-3">
                    <CheckCircle className="text-eb-lime w-4 h-4" />
                    <span className="text-slate-500">24/7 Support</span>
                </li>
                <li className="flex items-center gap-3">
                    <CheckCircle className="text-eb-lime w-4 h-4" />
                    <span className="text-slate-500">Live Chat</span>
                </li>
                 <li className="flex items-center gap-3">
                    <CheckCircle className="text-eb-lime w-4 h-4" />
                    <span className="text-slate-500">Email Updates</span>
                </li>
             </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
            <p>© 2026 EloyBrain. All rights reserved.</p>
            <div className="flex items-center gap-8">
                <Link href="#" className="hover:text-white">Privacy Policy</Link>
                <Link href="#" className="hover:text-white">Terms & Conditions</Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
