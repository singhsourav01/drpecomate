import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Users, Lightbulb } from "lucide-react";

// const advisoryBoard = [
//   {
//     name: "Dr. Rajendhar Puppala",
//     role: "Associate Professor",
//     org: "JSPM University",
//     desc: "Expert in academic research and curriculum development.",
//   },
//   {
//     name: "Anil Kumar Davu",
//     role: "Technical Manager",
//     org: "Mercedes-Benz R&D India",
//     desc: "Industry veteran with deep expertise in luxury automotive systems.",
//   },
//   {
//     name: "Bhaskar Gurram",
//     role: "Head of Avionics",
//     org: "ideaForge; Ex-HAL",
//     desc: "Specialist in avionics and embedded systems architecture.",
//   },
//   {
//     name: "Haribhushan B",
//     role: "Senior Engineer",
//     org: "Alstom; Ex-BHEL",
//     desc: "Focus on power electronics and heavy electrical systems.",
//   },
// ];

export default function EngineeringRnD() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-slate-900 py-20 text-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Engineering R&D
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Bridging the gap between conceptual research and industrial
            application. We provide expert consulting for academia and industry
            professionals.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <Card className="bg-white border-none shadow-lg">
              <CardContent className="pt-8 text-center">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-primary mb-6">
                  <Lightbulb className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Innovation Support</h3>
                <p className="text-slate-600">
                  Supporting PhD scholars and researchers with technical
                  expertise, simulation validation, and prototype development.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-none shadow-lg">
              <CardContent className="pt-8 text-center">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-primary mb-6">
                  <Briefcase className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Industry Consulting</h3>
                <p className="text-slate-600">
                  Helping automotive companies optimize their R&D processes,
                  adopt new technologies, and validate designs.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-none shadow-lg">
              <CardContent className="pt-8 text-center">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-primary mb-6">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Talent Development</h3>
                <p className="text-slate-600">
                  Creating custom training programs for corporate teams to
                  upskill in EV technology and modern tools.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
