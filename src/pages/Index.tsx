import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Users, ShieldCheck, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import DYPatilAkurdi from "@/assets/trusted-partner/DY Patil Akrudi.png"
import TataMotors from "@/assets/trusted-partner/Tata Motors.png"
import Vardhaman from "@/assets/trusted-partner/vardhaman.jpg"
import Akash from "@/assets/trainee/Akash Prajapati.png"
import Harshad from "@/assets/trainee/Harshad Lonagre.png"
import Shubham from "@/assets/trainee/Shubham Raj Singh.png"
import Shilpa from "@/assets/trainee/Shilpa Waykar.png"
import { FAQSection } from "@/pages/FAQ";

export default function Home() {
const testimonials = [
  {
    name: "Akash Prajapati",
    role: "Senior Manager at Tata Motors",
    quote:
      "DRP Ecomate Solutions has been an exceptional partner in advancing our cybersecurity capabilities. Their expertise is unmatched.",
    image: Akash,
  },
  {
    name: "Harshad Lonagre",
    role: "Senior Manager, Tata Motors",
    quote:
      "Excels in Sunroof ECU development, testing, and validation. Their precise engineering has helped us streamline our production.",
    image: Harshad,
  },
  {
    name: "Shubham Raj Singh",
    role: "Graduate Intern",
    quote:
      "An exceptional learning journey. The hands-on experience with ADAS, Stateflow-based modeling, and AUTOSAR was invaluable.",
    image: Shubham,
  },
  {
    name: "Shilpa Waykar",
    role: "M.Tech Student",
    quote:
      "Their expertise in EV aligned perfectly with my research. The lab infrastructure provided the perfect environment for innovation.",
    image: Shilpa,
  },
];


 const partners = [
  {
    name: "Tata Motors",
    logo: TataMotors,
  },
  {
    name: "Vardhaman College of Engineering",
    logo: Vardhaman,
  },
  {
    name: "DY Patil International University",
    logo: DYPatilAkurdi,
  },
];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-slate-900 overflow-hidden">
        {/* Abstract background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg
            className="h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
          </svg>
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6">
              Building <span className="text-primary">Eco-friendly</span>{" "}
              Expertise
            </h1>
            <p className="mx-auto max-w-2xl text-lg md:text-xl text-slate-300 mb-10">
              Design Research Practice for Ecomate Solutions is an MSME-registered organization delivering sustainable, eco-friendly solutions for green energy and automotive industries.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/courses">
                <Button size="lg" className="w-full sm:w-auto text-base">
                  Explore Courses
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-base bg-transparent text-white border-white hover:bg-white hover:text-slate-900"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-md border border-slate-100"
            >
              <div className="h-12 w-12 bg-blue-100 text-primary rounded-lg flex items-center justify-center mb-6">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">EV Technology</h3>
              <p className="text-slate-600">
                Cutting-edge training in Electric Vehicle systems, Battery
                Management, and Power Electronics.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-md border border-slate-100"
            >
              <div className="h-12 w-12 bg-blue-100 text-primary rounded-lg flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">R&D Consulting</h3>
              <p className="text-slate-600">
                Specialized consulting for automotive industry and academia,
                focusing on innovation and practical application.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-md border border-slate-100"
            >
              <div className="h-12 w-12 bg-blue-100 text-primary rounded-lg flex items-center justify-center mb-6">
                <Cpu className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Lab Infrastructure</h3>
              <p className="text-slate-600">
                Setup of advanced labs with state-of-the-art equipment for
                academic institutions and research centers.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <SectionHeader
            title="What Our Partners Say"
            subtitle="Trusted by industry leaders and academic excellence."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative"
              >
                <div className="absolute top-8 right-8 text-primary/20">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                  </svg>
                </div>
                <p className="text-slate-700 text-lg mb-6 italic leading-relaxed">
                  "{item.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={`${item.name} profile photo`}
                    className="h-20 w-20 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900">{item.name}</h4>
                    <p className="text-sm text-primary font-medium">
                      {item.role}
                    </p>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="">

      <FAQSection />
</section>

      {/* Partners Banner */}
      <section className="py-16 bg-slate-900 border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
          <p className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-8">
            Trusted Partners
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {partners.map((partner, idx) => (
  <div
    key={idx}
    className="flex items-center justify-center opacity-100 hover:opacity-100 transition-opacity"
  >
    <img
      src={partner.logo}
      alt={`${partner.name} logo`}
      className="h-40 md:h-40 object-contain transition-all"
    />
  </div>
))}

          </div>
        </div>
      </section>
    </div>
  );
}
