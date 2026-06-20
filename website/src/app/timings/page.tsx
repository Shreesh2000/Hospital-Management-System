import { Clock, MapPin } from 'lucide-react';

export default function TimingsPage() {
  return (
    <div className="py-20 max-w-5xl mx-auto px-4 min-h-[70vh]">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-display font-bold text-ink mb-4">Timings & Location</h1>
        <p className="text-whisper">We are centrally located and open 7 days a week.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-8 h-8 text-signal" />
            <h2 className="text-2xl font-bold text-ink">Clinic Hours</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-line pb-2">
              <span className="font-bold text-ink">Monday - Friday</span>
              <span className="text-whisper">8:00 AM - 9:00 PM</span>
            </div>
            <div className="flex justify-between items-center border-b border-line pb-2">
              <span className="font-bold text-ink">Saturday</span>
              <span className="text-whisper">9:00 AM - 7:00 PM</span>
            </div>
            <div className="flex justify-between items-center pb-2">
              <span className="font-bold text-ink">Sunday</span>
              <span className="text-whisper text-signal font-medium">10:00 AM - 2:00 PM</span>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-caution/10 rounded-lg border border-caution/20 text-sm">
            <p className="font-bold text-caution mb-1">Emergency Services</p>
            <p className="text-ink">Our emergency and trauma center is open 24/7. Please call our hotline for immediate assistance.</p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="w-8 h-8 text-signal" />
            <h2 className="text-2xl font-bold text-ink">Our Location</h2>
          </div>
          
          <p className="text-ink font-bold mb-1">MedFlow Clinic HQ</p>
          <p className="text-whisper mb-6">123 Health Avenue, Shivaji Nagar<br/>Pune, Maharashtra 411005</p>
          
          <div className="w-full h-48 bg-canvas rounded-lg border border-line flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{ backgroundImage: 'url(https://maps.googleapis.com/maps/api/staticmap?center=Shivaji+Nagar,Pune&zoom=14&size=600x300&sensor=false)' }} />
             <div className="relative z-10 w-10 h-10 bg-signal rounded-full shadow-elevated flex items-center justify-center animate-bounce">
               <MapPin className="w-5 h-5 text-white" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
