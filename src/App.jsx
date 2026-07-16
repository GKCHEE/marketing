import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import emailjs from '@emailjs/browser';
import { db } from './firebase';
import { Download, ChevronRight, PenTool, Layers, CheckCircle, ShieldCheck, Mail } from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Transmitting secure message...');
    
    try {
      // 1. Save to Firebase Firestore
      await addDoc(collection(db, 'messages'), {
        ...formData,
        timestamp: new Date()
      });

      // 2. Send via EmailJS
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus('Message sent successfully. I will be in touch shortly.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus('Error sending message. Please email me directly at cgheechin@gmail.com.');
    }
  };

  // Upgraded B2B Marketing Cloudinary Array
  const portfolioImages = [
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1783999161/image_import_1_ght7jj.png", title: "PDF to CAD Conversion: Establishing Base Geometry" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1783998390/rooms_and_areas_1_l7ceal.jpg", title: "Spatial Zoning: Precise Square Footage Calculations" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1783999654/rooms_and_areas_2_hvx1al.jpg", title: "Interior Layout Strategy: Client-Ready Floor Plans" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784005534/linking_1_p925uf.jpg", title: "Seamless CAD-to-BIM Integration: Zero Data Loss" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784007377/annotating_and_tagging_1_wd51b2.jpg", title: "Commercial-Grade Detailing & Smart Tagging" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784007771/annotating_and_tagging_2_m95edh.jpg", title: "Construction-Ready Dimensions & Annotation" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784000368/graphical_setting_1_ijhghz.jpg", title: "Bespoke Graphical Standards for ID Presentations" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784005045/graphical_setting_2_b2n4rl.jpg", title: "High-Contrast Visual Hierarchy & Lineweights" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784000859/massing_and_toposurface_1_wq4tzt.jpg", title: "Exterior Site Massing & Topographical Modeling" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784006159/section_1_cimpk3.jpg", title: "Structural Section Cuts for Contractor Review" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784008354/modeling_1_wbljbn.jpg", title: "Phase 1: Volumetric 3D Revit Assembly" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784008690/modeling_2_c5ljvj.jpg", title: "Phase 2: Advanced Architectural Element Modeling" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784009050/3d_views_1_mcb8d0.jpg", title: "Final 3D Mockup: Perfect for Property Listings" },
    { src: "https://res.cloudinary.com/noeq4ceq/image/upload/v1784009281/3d_views_2_owp8f1.jpg", title: "Immersive Perspective Render for Client Buy-In" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-emerald-100">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-6 px-8 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
            Digital Marketing <span className="text-emerald-600">Drafting</span>
          </h1>
          <div className="flex items-center gap-6">
            {/* Highly Prominent Gmail Link in Header */}
            <a href="mailto:cgheechin@gmail.com" className="hidden md:inline-block text-emerald-600 font-black hover:text-emerald-800 transition-colors">
              cgheechin@gmail.com
            </a>
            <a href="#contact" className="text-sm font-bold bg-slate-900 text-white px-6 py-3 rounded-full hover:bg-emerald-600 transition-colors whitespace-nowrap">
              Hire Remote Draftsman
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* 1. HERO SECTION */}
        <section className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full text-sm font-bold mb-6">
            <CheckCircle className="w-4 h-4" /> Available for Remote Freelance Projects
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-6 tracking-tight">
            From Idea to <span className="text-emerald-600">Detail Design</span>
          </h2>
          <p className="text-xl text-slate-600 font-medium leading-relaxed mb-8">
            Go from rough hand-drawn sketches and PDFs to production-grade architectural drawing files. Provide your Boutique ID Firm or Real Estate Agency with the exact technical authority required to win clients and close properties.
          </p>
          <p className="text-lg text-slate-800 font-bold">
            Utilizing both Imperial & Metric units for American and International markets.
          </p>
        </section>

        {/* 2. DUAL MEDIA VIDEOS (THE HOOK) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          {/* Video 1 */}
          <div className="glass-panel rounded-3xl p-6 border-t-4 border-t-emerald-500 flex flex-col group hover:shadow-2xl transition-all">
            <h3 className="text-2xl font-black mb-2 text-slate-900 tracking-tight uppercase">The Core Architecture</h3>
            <p className="text-slate-600 mb-6 font-medium">Advanced Detail Design: Transition from basic geometry into highly refined, commercial-ready 3D Revit models.</p>
            <div className="aspect-video w-full bg-slate-900 rounded-xl overflow-hidden shadow-inner border border-slate-200 mt-auto relative">
              <iframe 
                src="https://youtube.com/embed/rXPNAbCY-Ug" 
                title="2D AutoCAD Floor Plan Strategy" 
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
            <p className="text-center text-sm font-bold text-slate-500 mt-4 uppercase tracking-widest">Watch the Revit Demo Series Here</p>
          </div>

          {/* Video 2 */}
          <div className="glass-panel rounded-3xl p-6 border-t-4 border-t-slate-800 flex flex-col group hover:shadow-2xl transition-all">
            <h3 className="text-2xl font-black mb-2 text-slate-900 tracking-tight uppercase">Concept to Reality</h3>
            <p className="text-slate-600 mb-6 font-medium">Navigate the interface flawlessly: From rough PDF sketches to production-grade 2D AutoCAD execution.</p>
            <div className="aspect-video w-full bg-slate-900 rounded-xl overflow-hidden shadow-inner border border-slate-200 mt-auto relative">
              <iframe 
                src="https://youtube.com/embed/xRIrcQ1DvTg" 
                title="3D Revit Concept Modeling" 
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
            <p className="text-center text-sm font-bold text-slate-500 mt-4 uppercase tracking-widest">Watch the AutoCAD Demo Series Here</p>
          </div>
        </section>

        {/* 3. SERVICES & PRICING */}
        <section className="bg-slate-900 text-white rounded-3xl p-10 md:p-16 mb-24 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-16 opacity-5 pointer-events-none">
            <Layers className="w-64 h-64" />
          </div>
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl font-black mb-6 uppercase tracking-tight">Services & Pricing</h2>
            
            {/* UPDATED SERVICES TEXT EMPHASIZING GMAIL */}
            <p className="text-xl text-slate-300 font-medium mb-12">
              If you need extra drafting hands to clear your backlog, just reply via the contact form below or email me directly at <a href="mailto:cgheechin@gmail.com" className="text-emerald-400 font-bold underline hover:text-emerald-300">cgheechin@gmail.com</a> with a test sketch. I process scans, PDFs, and site measurements into fully developed architectural designs. 
              Once completed, the working files (DWG/RVT) are sent directly to your email.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
                <PenTool className="w-8 h-8 text-emerald-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">2D Floor Plan Conversions</h3>
                <p className="text-slate-400 mb-6 text-sm">PDF/Sketch to clean AutoCAD (DWG)</p>
                <div className="text-4xl font-black text-emerald-400">$25 <span className="text-lg font-bold text-slate-500">USD</span></div>
              </div>
              <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
                <Layers className="w-8 h-8 text-emerald-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">3D Revit Concept Modeling</h3>
                <p className="text-slate-400 mb-6 text-sm">Elevate listings with complete 3D mockups</p>
                <div className="text-4xl font-black text-emerald-400">$40 <span className="text-lg font-bold text-slate-500">USD</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. THE DIGITAL CHRONICLE (CLOUDINARY) */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tight">Marketing Visuals & Concept Layouts</h2>
            <p className="text-lg font-bold text-slate-600">The Digital Chronicle: From rough PDF import to a fully modeled 3D views.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioImages.map((img, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-4 shadow-md border border-slate-200 group hover:border-emerald-500 transition-colors">
                <div className="w-full h-48 bg-slate-100 rounded-xl overflow-hidden mb-4 relative">
                  <img 
                    src={img.src} 
                    alt={img.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <h4 className="font-bold text-slate-800 text-center uppercase text-sm tracking-wide">{img.title}</h4>
              </div>
            ))}
          </div>
        </section>

        {/* 5. INTEGRATED CONTACT & CONTRIBUTION PORTAL */}
        <section id="contact" className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tight">Integrated Workflow Portal</h2>
            <p className="text-lg font-bold text-slate-600">Submit assignments, ask questions, or process your secure payment.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Card A: Payment & Support (EXTERNAL LINKS REMOVED) */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border-t-4 border-t-blue-600 flex flex-col h-full">
              <div className="mb-8">
                <ShieldCheck className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-3xl font-black text-slate-900 uppercase">Secure Financial Portal</h3>
                <p className="text-slate-600 font-medium mt-2">Support the services. Customers choose what to pay. Handling multi-currency.</p>
              </div>

              <div className="space-y-4 mb-8">
                <a 
                  href="https://buy.stripe.com/7sY4gz6Rg2JAceZgpE7ok00" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-between w-full bg-[#635bff] hover:bg-[#524bc2] text-white font-bold text-lg py-4 px-6 rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  <span>Pay via Stripe (Credit/Debit)</span>
                  <ChevronRight className="w-5 h-5" />
                </a>

                <a 
                  href="https://www.paypal.com/paypalme/CHINCHEONGGHEE" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-between w-full bg-[#003087] hover:bg-[#002266] text-white font-bold text-lg py-4 px-6 rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  <span>PayPal (International)</span>
                  <ChevronRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Card B: Direct Contact Form */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border-t-4 border-t-emerald-500">
              <div className="mb-8">
                <Mail className="w-12 h-12 text-emerald-500 mb-4" />
                <h3 className="text-3xl font-black text-slate-900 uppercase">Send Me a Message</h3>
                
                {/* PROMINENT GMAIL REMINDER ADDED HERE */}
                <p className="text-slate-600 font-medium mt-2">Send your test sketch via the form below.</p>
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mt-4">
                  <p className="text-slate-800 font-bold text-sm">
                    Need to attach a PDF or CAD file? Email me directly at:<br/>
                    <a href="mailto:cgheechin@gmail.com" className="text-emerald-600 text-base underline mt-1 block">cgheechin@gmail.com</a>
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="group">
                  <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2 uppercase">Name / Firm</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-slate-50 rounded-xl border border-slate-200 focus:ring-0 focus:border-emerald-500 focus:bg-white transition-all outline-none font-medium text-slate-900"
                    placeholder="John Doe ID"
                  />
                </div>
                <div className="group">
                  <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2 uppercase">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-slate-50 rounded-xl border border-slate-200 focus:ring-0 focus:border-emerald-500 focus:bg-white transition-all outline-none font-medium text-slate-900"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="group">
                  <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2 uppercase">Project Details</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-slate-50 rounded-xl border border-slate-200 focus:ring-0 focus:border-emerald-500 focus:bg-white transition-all outline-none resize-y font-medium text-slate-900"
                    placeholder="I need a 2D floor plan converted from this attached PDF link..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-lg py-4 rounded-xl transition-all shadow-md hover:shadow-lg uppercase tracking-wide flex items-center justify-center gap-2"
                >
                  Send Secure Message
                </button>

                {status && (
                  <div className={`p-4 rounded-xl text-center font-bold text-sm ${status.includes('successfully') ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                    {status}
                  </div>
                )}
              </form>
            </div>
            
          </div>
        </section>
      </main>

      {/* 6. DOWNLOADABLE MATERIALS (FOOTER) */}
      <footer className="bg-slate-900 text-white py-12 border-t-4 border-emerald-500">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-black uppercase mb-6 tracking-tight">Downloadable Materials</h2>
          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
            Access free sample examples of my drafting work (PDF/DWG/RVT files) to verify commercial-grade technical execution before hiring.
          </p>
          <a 
            href="https://drive.google.com/file/d/1dCR0_4x0YuluX0W7E-CGC2p5JvQopbNz/view?usp=sharing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl uppercase"
          >
            <Download className="w-5 h-5" />
            Access Google Drive Materials
          </a>
          
          <div className="mt-16 text-slate-600 font-bold text-sm">
            © {new Date().getFullYear()} Digital Marketing Drafting. Remote Freelance Draftsman. <br/>
            Contact: <a href="mailto:cgheechin@gmail.com" className="hover:text-emerald-400 transition-colors">cgheechin@gmail.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
