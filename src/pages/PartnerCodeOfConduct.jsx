import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHandshake,
  FaCertificate,
  FaVial,
  FaHandHoldingMedical,
  FaUserSecret,
  FaFileInvoiceDollar,
  FaGavel,
} from "react-icons/fa";

const PolicyHero = ({ title, subtitle }) => (
  <section className="relative min-h-[350px] md:min-h-[450px] flex items-center justify-center overflow-hidden pt-28 md:pt-44 pb-16 md:pb-20 bg-secondary">
    <div className="container mx-auto px-6 relative z-10 text-center">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-secondary font-bold text-xs uppercase tracking-[0.4em] mb-4 block"
      >
        {subtitle}
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-white text-3xl md:text-5xl font-black uppercase tracking-tight mb-8"
      >
        {title}
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center justify-center gap-3 text-white/90 text-xs font-medium uppercase tracking-[0.2em] bg-white/10 backdrop-blur-md w-fit mx-auto px-8 py-3 rounded-full border border-white/20 shadow-xl"
      >
        <Link to="/" className="hover:text-secondary transition-colors">
          Home
        </Link>
        <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
        <span className="text-white/70">{title}</span>
      </motion.div>
    </div>
  </section>
);

const PartnerCodeOfConduct = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    {
      icon: FaCertificate,
      title: "Licensing & Regulatory Compliance",
      content:
        "Partner laboratories must hold valid statutory licenses and comply with all applicable state health authority guidelines, including NABL/NABH accreditation standards wherever applicable.",
    },
    {
      icon: FaVial,
      title: "Diagnostic Accuracy & Reporting",
      content:
        "Laboratories take full responsibility for diagnostic accuracy, quality control, calibrated equipment, and timely verification of medical reports by qualified medical professionals.",
    },
    {
      icon: FaHandHoldingMedical,
      title: "Sample Collection Standards",
      content:
        "All laboratory and home sample collections must adhere to strict hygiene, sterile handling, proper labelling, bio-medical waste safety, and professional patient care protocols.",
    },
    {
      icon: FaUserSecret,
      title: "Patient Data Confidentiality",
      content:
        "Partner laboratories must maintain strict confidentiality of all patient records, contact information, and medical reports. Any unauthorised sharing or breach of patient privacy is strictly prohibited.",
    },
    {
      icon: FaFileInvoiceDollar,
      title: "Pricing & Rate List Integrity",
      content:
        "All rate lists, test availability, timings, and documents submitted on Labo India must remain accurate, transparent, and honoured without hidden charges or misleading practices.",
    },
    {
      icon: FaGavel,
      title: "Verification & Enforcement",
      content:
        "Labo India is authorised to verify submitted credentials, documents, and certifications at any time. Any false information or breach of this Code of Conduct may result in immediate termination of partnership and legal action.",
    },
  ];

  return (
    <main className="bg-gray-50/50">
      <PolicyHero
        title="Partner Code of Conduct"
        subtitle="Quality & Ethics Framework"
      />

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100"
          >
            {/* Header Banner */}
            <div className="bg-primary p-8 md:p-12 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-secondary text-2xl mx-auto mb-6 backdrop-blur-md border border-white/5">
                  <FaHandshake />
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-4 uppercase tracking-tight">
                  Partner <span className="text-secondary">Standards</span>
                </h2>
                <p className="text-white/80 font-medium max-w-2xl mx-auto leading-relaxed italic">
                  "Partner laboratories uphold the highest standards of
                  diagnostic integrity, patient safety, statutory compliance,
                  and data confidentiality across the Labo India network."
                </p>
              </div>
            </div>

            {/* Conduct Grid */}
            <div className="p-6 md:p-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {sections.map((section, idx) => (
                <div key={idx} className="group">
                  <div className="flex gap-6 mb-4">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-secondary text-xl border border-gray-100 group-hover:bg-secondary group-hover:text-white transition-all duration-300 shadow-sm">
                      <section.icon />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-primary uppercase tracking-tight mb-3">
                        {section.title}
                      </h3>
                      <div className="h-0.5 w-12 bg-secondary/20 group-hover:w-20 transition-all duration-500 mb-4"></div>
                    </div>
                  </div>
                  <p className="text-primary/70 font-semibold text-sm leading-relaxed italic border-l-2 border-gray-50 pl-6 group-hover:border-secondary/20 transition-colors">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Note */}
            <div className="bg-gray-50 p-6 md:p-10 border-t border-gray-100 text-center">
              <p className="text-primary/40 text-xs font-bold uppercase tracking-[0.3em] mb-4">
                Accuracy • Integrity • Confidentiality
              </p>
              <div className="flex justify-center gap-8">
                <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default PartnerCodeOfConduct;
