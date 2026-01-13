import { SectionHeader } from "@/components/SectionHeader";
import {
  Cpu,
  BatteryCharging,
  GraduationCap,
  FlaskConical,
  BadgeCheck,
} from "lucide-react";

const services = [
  {
    title: "EV Powertrain Training",
    icon: Cpu,
    description:
      "Hands-on training on EV powertrain architecture, modeling, and control strategies.",
  },
  {
    title: "Battery Management Systems",
    icon: BatteryCharging,
    description:
      "Design, simulation, and validation of BMS using MATLAB, Simulink, and Stateflow.",
  },
  {
    title: "Academic Lab Infrastructure",
    icon: GraduationCap,
    description:
      "End-to-end setup of EV and automotive labs aligned with UG and PG curriculum needs.",
  },
  {
    title: "R&D Consulting",
    icon: FlaskConical,
    description:
      "Research-driven consulting for EV, ADAS, and automotive innovation programs.",
  },
  {
    title: "Industry Certifications",
    icon: BadgeCheck,
    description:
      "Industry-recognized certification programs for students and working professionals.",
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="">
                 <section className="bg-slate-900 py-20 text-white mb-8">
        <div className=" text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Focused solutions for academia, industry, and research-driven innovation.
          </p>
        </div>
      </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mx-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
