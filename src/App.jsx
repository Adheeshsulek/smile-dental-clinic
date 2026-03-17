import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Calendar, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Smile as SmileIcon, 
  Activity, 
  Stethoscope, 
  CheckCircle2,
  Heart,
  Mail,
  Instagram,
  Facebook
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen">
      {/* Top Bar */}
      <div className="bg-teal-700 text-teal-50 py-2 px-4 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="flex items-center"><Phone size={14} className="mr-2" /> +1 (555) 123-4567</span>
            <span className="flex items-center"><MapPin size={14} className="mr-2" /> 123 Smile Avenue, Dental District</span>
          </div>
          <div className="flex items-center"><Clock size={14} className="mr-2" /> Mon-Sat: 8:00 AM - 7:00 PM</div>
        </div>
      </div>

      {/* Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
              <SmileIcon className="h-10 w-10 text-teal-600" />
              <span className="ml-2 text-2xl font-bold text-slate-800 tracking-tight">Smile<span className="text-teal-600">.</span></span>
            </div>

            <nav className="hidden md:flex space-x-8 items-center">
              <button onClick={() => scrollToSection('home')} className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Home</button>
              <button onClick={() => scrollToSection('services')} className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Treatments</button>
              <button onClick={() => scrollToSection('location')} className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Location</button>
              <button onClick={() => scrollToSection('contact')} className="bg-teal-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-teal-700 transition-colors shadow-md flex items-center">
                <Calendar size={18} className="mr-2" /> Book Now
              </button>
            </nav>

            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-600">
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 shadow-lg absolute w-full px-4 py-6 space-y-4 text-center">
            <button onClick={() => scrollToSection('home')} className="block w-full py-2">Home</button>
            <button onClick={() => scrollToSection('services')} className="block w-full py-2">Treatments</button>
            <button onClick={() => scrollToSection('location')} className="block w-full py-2">Location</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full py-3 bg-teal-600 text-white rounded-full">Book Now</button>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative bg-teal-50 overflow-hidden px-4">
          <div className="max-w-7xl mx-auto pt-16 pb-20 lg:pt-28 lg:pb-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6 text-left">
                  A beautiful smile <br />
                  <span className="text-teal-600">starts here.</span>
                </h1>
                <p className="text-lg text-slate-600 mb-8 max-w-lg text-left">
                  Experience world-class dental care in a relaxing environment. Our expert team is dedicated to your family's oral health using modern technology.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={() => scrollToSection('contact')} className="bg-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-teal-700 shadow-lg flex items-center justify-center transition-all">
                    Book Your Visit <ChevronRight size={20} className="ml-2" />
                  </button>
                </div>
              </div>
              <div className="hidden lg:block relative">
                {/* RESTORED: Dentist Operating Image */}
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80" 
                  alt="Dentist performing procedure" 
                  className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center border border-teal-50">
                   <div className="bg-teal-100 p-3 rounded-full text-teal-600 mr-4">
                    <ShieldCheck size={32} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-slate-500 font-medium">Trusted by</p>
                    <p className="text-xl font-bold text-slate-800">2,500+ Patients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Features */}
        <section className="bg-white py-12 border-b border-slate-100 relative z-10">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center p-6 bg-white rounded-2xl border border-slate-50 shadow-sm">
              <div className="bg-teal-50 p-4 rounded-xl text-teal-600 mr-5"><Stethoscope size={32} /></div>
              <div className="text-left"><h3 className="font-bold text-lg">Expert Doctors</h3><p className="text-slate-500 text-sm">Qualified Specialists</p></div>
            </div>
            <div className="flex items-center p-6 bg-white rounded-2xl border border-slate-50 shadow-sm">
              <div className="bg-blue-50 p-4 rounded-xl text-blue-600 mr-5"><Activity size={32} /></div>
              <div className="text-left"><h3 className="font-bold text-lg">Modern Tech</h3><p className="text-slate-500 text-sm">Painless Equipment</p></div>
            </div>
            <div className="flex items-center p-6 bg-white rounded-2xl border border-slate-50 shadow-sm">
              <div className="bg-rose-50 p-4 rounded-xl text-rose-600 mr-5"><Heart size={32} /></div>
              <div className="text-left"><h3 className="font-bold text-lg">Gentle Care</h3><p className="text-slate-500 text-sm">Patient Comfort First</p></div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 bg-slate-50 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Specialized Treatments</h2>
              <div className="w-20 h-1.5 bg-teal-600 mx-auto rounded-full mb-6"></div>
              <p className="text-slate-600 max-w-2xl mx-auto">From routine checkups to advanced cosmetic procedures, we offer comprehensive dental solutions.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: 'General Dentistry', desc: 'Routine checkups, cleanings, and preventative care.' },
                { name: 'Cosmetic Surgery', desc: 'Transform your look with veneers, bonding and aesthetic shaping.' },
                { name: 'Orthodontics', desc: 'Modern braces and clear aligners to straighten teeth for all ages.' },
                { name: 'Teeth Whitening', desc: 'Safe, professional whitening treatments for instant results.' },
                { name: 'Dental Implants', desc: 'Permanent, natural-looking tooth replacements.' },
                { name: 'Pediatric Care', desc: 'Specialized and friendly dental services designed for children.' }
              ].map((service, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1 text-left">
                  <div className="bg-teal-50 w-14 h-14 rounded-lg flex items-center justify-center text-teal-600 mb-6">
                    <CheckCircle2 size={30} />
                  </div>
                  <h4 className="text-xl font-bold mb-3">{service.name}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Google Maps Section */}
        <section id="location" className="py-24 bg-white px-4">
          <div className="max-w-7xl mx-auto">
             <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Find Our Clinic</h2>
              <div className="w-20 h-1.5 bg-teal-600 mx-auto rounded-full mb-6"></div>
              <p className="text-slate-600">Located in the heart of the city for your convenience.</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8 items-stretch">
              {/* Contact Details Card */}
              <div className="lg:col-span-1 bg-teal-50 p-8 rounded-3xl flex flex-col justify-between text-left">
                <div>
                  <h3 className="text-2xl font-bold text-teal-900 mb-6">Location Details</h3>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <MapPin className="text-teal-600 mr-4 shrink-0" />
                      <p className="text-teal-800">123 Smile Avenue, Medical District,<br />Your City, State 56789</p>
                    </div>
                    <div className="flex items-start">
                      <Phone className="text-teal-600 mr-4 shrink-0" />
                      <p className="text-teal-800">+1 (555) 123-4567</p>
                    </div>
                    <div className="flex items-start">
                      <Mail className="text-teal-600 mr-4 shrink-0" />
                      <p className="text-teal-800">hello@smiledental.com</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-8 border-t border-teal-200">
                  <h4 className="font-bold text-teal-900 mb-4">Opening Hours</h4>
                  <div className="flex justify-between text-teal-800 text-sm mb-2">
                    <span>Mon - Fri</span>
                    <span>8:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between text-teal-800 text-sm">
                    <span>Saturday</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Map Embed */}
              <div className="lg:col-span-2 h-[450px] rounded-3xl overflow-hidden shadow-inner border border-slate-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0142987032547!2d-122.4013606846819!3d37.79410197975619!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085806037da9579%3A0x6435017a59929f9!2sEmbarcadero%20Center!5e0!3m2!1sen!2sus!4v1679000000000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Smile Dental Location"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* Contact/Booking Section */}
        <section id="contact" className="py-24 bg-teal-800 text-white px-4 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-4xl font-bold mb-6">Ready to improve your smile?</h2>
            <p className="text-teal-100 text-lg mb-10 max-w-2xl mx-auto">
              Schedule your consultation today and join our family of happy patients. We look forward to seeing you!
            </p>
            <div className="bg-white text-slate-900 p-8 md:p-10 rounded-3xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Request an Appointment</h3>
              
              {/* RESTORED: Fully functional Web3Forms integration */}
              <form action="https://api.web3forms.com/submit" method="POST" className="space-y-4">
                {/* REMINDER: Paste your access key in the value below */}
                <input type="hidden" name="access_key" value="6df4b4f5-9fde-4118-b05d-ca026d0974d2" />
                <input type="hidden" name="subject" value="New Appointment Request - Smile Dental" />
                <input type="hidden" name="from_name" value="Smile Dental Website" />
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1 ml-1">Full Name</label>
                    <input name="name" type="text" placeholder="John Doe" className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition-all bg-slate-50" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1 ml-1">Phone Number</label>
                    <input name="phone" type="tel" placeholder="(555) 000-0000" className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition-all bg-slate-50" required />
                  </div>
                </div>
                <div className="text-left">
                  <label className="block text-sm font-semibold text-slate-700 mb-1 ml-1">Treatment Interest</label>
                  <select name="service" className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition-all bg-slate-50 appearance-none cursor-pointer">
                    <option>General Checkup</option>
                    <option>Teeth Whitening</option>
                    <option>Orthodontics</option>
                    <option>Dental Implants</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-teal-700 transition-all shadow-md active:scale-[0.98]">
                  Confirm Request
                </button>
              </form>
            </div>
          </div>
          {/* Decorative background circle */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-700 rounded-full -mr-20 -mt-20 blur-3xl opacity-50"></div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-300 py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-left">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center text-white mb-6">
              <SmileIcon className="h-8 w-8 text-teal-500 mr-2" />
              <span className="text-2xl font-bold">Smile.</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">Providing high-quality dental care with a gentle touch. Your comfort and oral health are our top priorities.</p>
            <div className="flex space-x-4">
              <button className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 transition-colors"><Instagram size={18} /></button>
              <button className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 transition-colors"><Facebook size={18} /></button>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => scrollToSection('home')} className="hover:text-teal-400 transition-colors">Home</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-teal-400 transition-colors">Our Treatments</button></li>
              <li><button onClick={() => scrollToSection('location')} className="hover:text-teal-400 transition-colors">Find Location</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-teal-400 transition-colors">Book Online</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Treatments</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-teal-400 cursor-pointer">Checkups & Cleaning</li>
              <li className="hover:text-teal-400 cursor-pointer">Whitening</li>
              <li className="hover:text-teal-400 cursor-pointer">Implants</li>
              <li className="hover:text-teal-400 cursor-pointer">Emergency Care</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Emergency</h4>
            <p className="text-sm mb-4">Available for emergency cases during working hours.</p>
            <div className="bg-slate-800 p-4 rounded-xl flex items-center">
              <Phone className="text-teal-500 mr-3" size={20} />
              <span className="font-bold text-white text-lg">+1 (555) 123-4567</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} Smile Dental Clinic. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}