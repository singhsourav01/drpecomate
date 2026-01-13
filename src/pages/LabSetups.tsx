import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import engineeringLabs from "@/assets/labs/modernengineeringlabs.png"

export default function LabSetups() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Advanced Lab Infrastructure
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            We empower academic institutions with state-of-the-art EV and
            automotive labs, fostering hands-on learning and research.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold mb-6 text-slate-900">
                Comprehensive EV Lab Setup
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Our turnkey solutions for EV labs include everything from
                component benches to advanced simulation tools. We ensure your
                students get industry-relevant practical experience.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "BLDC Motor Testing Bench",
                  "Battery Pack Assembly Station",
                  "BMS Testing & Validation Setup",
                  "Charging Station Simulators",
                  "EV Powertrain Analysis Kits",
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <div className="bg-green-100 p-1 rounded-full mr-3">
                      <Check className="h-4 w-4 text-green-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact">
                <Button size="lg">Request Consultation</Button>
              </Link>
            </div>
            <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-2xl">
              {/* Lab equipment setup */}
              <img
                src={engineeringLabs}
                alt="Modern Engineering Lab"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              {/* Computer lab simulation */}
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
                alt="Simulation Lab"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6 text-slate-900">
                Simulation & Software Labs
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Modern automotive engineering relies heavily on simulation. We
                set up dedicated software labs with industry-standard tools for
                Model-Based Design (MBD).
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "MATLAB & Simulink Integration",
                  "HIL (Hardware-in-Loop) Simulators",
                  "AUTOSAR Development Tools",
                  "CAD/CAE Workstations",
                  "Real-time Target Machines",
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <div className="bg-green-100 p-1 rounded-full mr-3">
                      <Check className="h-4 w-4 text-green-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Ready to upgrade your infrastructure?
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Partner with us to create a world-class learning environment for the
            next generation of engineers.
          </p>
          <Link to="/contact">
            <Button size="lg" className="shadow-lg shadow-primary/25">
              Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
