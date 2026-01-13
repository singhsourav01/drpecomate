import { SectionHeader } from "@/components/SectionHeader";
import { Clock, CheckCircle, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import AcademiaImg from "@/assets/courses/classroom.jpg";
import DeliveryImg from "@/assets/courses/modeofdelivery.jpg";
import { Button } from "@/components/ui/button";

const supportModels = [
  {
    title: "For Academia & Industry",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800",
    points: [
      "Short-term certification courses (Workshops, FDPs, ETPs) – 1 to 15 Days",
      "Skilling course certification in specialized modules – 6 Months",
    ],
  },
  {
    title: "Only for Academia",
    image: AcademiaImg,
    points: [
      "Design & delivery of Minor, Core, Elective, Value Added & Practical Courses (UG & PG)",
      "Internships – 1 to 3 Months",
      "Dissertation guidance for UG & PG programs",
    ],
  },
  {
    title: "Only for Industry",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
    points: [
      "Consultancy for developing Industry–Academia collaboration models",
    ],
  },
  {
    title: "Mode of Delivery",
    image: DeliveryImg,
    points: ["Online", "Offline", "Hybrid"],
  },
];


export default function Courses() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <SectionHeader
          title="Courses & Engagement Models"
          subtitle="Structured programs supporting academia, industry, and collaborative skilling."
        />

        {/* Support Models */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {supportModels.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100"
            >
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {item.title}
                </h3>

                <ul className="space-y-2 text-sm text-slate-600">
                  {item.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start">
                      <CheckCircle className="h-4 w-4 mr-2 text-primary mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Vertical 1 */}
        <div className="bg-white rounded-2xl p-10 shadow-lg border border-slate-100">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
            <h2 className="text-3xl font-bold text-slate-900">
              Vertical 1: Electric Vehicles
            </h2>
            <Badge className="mt-4 md:mt-0 bg-primary text-white">
              3–6 Months
            </Badge>
          </div>

          <div className="flex items-center text-sm text-slate-500 mb-6">
            <Clock className="h-4 w-4 mr-2" />
            Duration: 3–6 Months
          </div>

          <h4 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            <BookOpen className="h-5 w-5 mr-2" />
            Modules Covered
          </h4>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
            {[
              "M1: Physical Modelling of a Vehicle",
              "M2: Essentials of Battery",
              "M3: Battery Management System (BMS)",
              "M4: EV Motor Control Algorithms",
              "M5: EV Charging Infrastructure",
              "M6: Intelligent Vehicles (ADAS, AUTOSAR, SDV)",
              "M7: EV Safety",
              "M8: Powertrain Modelling",
            ].map((module, idx) => (
              <li key={idx} className="flex items-start">
                <CheckCircle className="h-4 w-4 mr-2 text-primary mt-0.5" />
                {module}
              </li>
            ))}
          </ul>


        </div>

        <div className="flex gap-4 mt-4">
            <div>
          <a href="/Brochure.pdf" download>
            <Button variant="outline" size="lg">
              Download Brochure
            </Button>
          </a>
          </div>
            <div>
          <a href="/DRPES UG and PG Dissertation Titles.xlsx" download>
            <Button variant="outline" size="lg">
              Problem Statement
            </Button>
          </a>
          </div>
            <div>
          <a href="/contact">
            <Button variant="outline" size="lg">
              Contact Us
            </Button>
          </a>
          </div>
        </div>
      </div>
    </section>
  );
}
