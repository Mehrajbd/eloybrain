"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTA from "@/components/landing/CTA";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-eb-dark">
      <Navbar />

      <main className="flex-grow pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-24 relative"
          >
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-eb-purple/20 blur-[120px] rounded-full pointer-events-none -z-10" />
            <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tight">
              Contact Us
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left Col: Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-eb-lime text-xs font-bold tracking-widest uppercase mb-4 block">
                GET IN TOUCH
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-12 leading-tight">
                We are Here to <br /> Help You!
              </h2>

              <div className="space-y-12">
                {/* Phone */}
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-eb-purple flex items-center justify-center transition-transform group-hover:scale-110">
                    <Phone className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xl mb-1">Phone</h4>
                    <p className="text-slate-400 text-lg">+01 556 6969 70</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-eb-purple flex items-center justify-center transition-transform group-hover:scale-110">
                    <Mail className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xl mb-1">Email</h4>
                    <p className="text-slate-400 text-lg">info@yoursite.com</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-eb-purple flex items-center justify-center transition-transform group-hover:scale-110">
                    <MapPin className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xl mb-1">Address</h4>
                    <p className="text-slate-400 text-lg">Nuansa Anyelir, Ubud Memory, NY 9066</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Col: Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-eb-card p-8 md:p-12 rounded-[3rem] border border-white/5 shadow-2xl shadow-eb-purple/5"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-white text-sm font-bold block ml-1">First Name</label>
                    <input 
                      type="text" 
                      placeholder="First Name" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-eb-lime/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-white text-sm font-bold block ml-1">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Last Name" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-eb-lime/50 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-white text-sm font-bold block ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="Add Email Address" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-eb-lime/50 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white text-sm font-bold block ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="Enter Phone Number" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-eb-lime/50 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white text-sm font-bold block ml-1">Message</label>
                  <textarea 
                    rows={4} 
                    placeholder="Write your message here" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-eb-lime/50 transition-colors resize-none"
                  />
                </div>

                <Button variant="primary" size="lg" className="rounded-full px-10 font-bold uppercase tracking-widest text-xs w-full sm:w-fit">
                    SUBMIT MESSAGE <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </motion.div>
          </div>

          {/* Map Placeholder */}
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="mt-24 h-[500px] w-full rounded-[3rem] overflow-hidden grayscale opacity-50 contrast-125 border border-white/10"
          >
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.252808218!2d-74.11976373946229!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1691123456789!5m2!1sen!2sbd" 
                className="w-full h-full"
                loading="lazy" 
            />
          </motion.div>
        </div>
      </main>

      <CTA />
      <Footer />
    </div>
  );
}
