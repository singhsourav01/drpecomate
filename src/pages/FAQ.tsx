import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Does any module require specific domain knowledge?",
    answer:
      "No. The curriculum is designed for engineering graduates from Electrical, Electronics, Mechanical, and Computer Science backgrounds. Anyone motivated to excel in EV, automotive, or green energy domains can comfortably follow the program.",
  },
  {
    question: "What is the expected outcome of the internship?",
    answer:
      "Participants gain broader domain knowledge, hands-on exposure to industry-relevant software and simulation tools, and an understanding of connected automotive and EV technologies.",
  },
  {
    question: "What is the expected outcome of the dissertation?",
    answer:
      "Participants gain deep expertise in a specific domain or tool, along with practical exposure to EV systems, MATLAB, Simulink, Simscape, Stateflow, Vehicle Network Toolbox, and AUTOSAR.",
  },
  {
    question: "What are the thrust areas?",
    answer:
      "Embedded Systems for Automotive, ADAS, Software Defined Vehicles (SDV), Model-Based Design (MBD), SIL, PIL, HIL, and Rapid Control Prototyping (RCP).",
  },
  {
    question: "What is the nature of ongoing dissertations and internships?",
    answer:
      "Projects include BMS algorithm development using Stateflow, AUTOSAR-based EV applications, motor controller analysis, ECU simulation, EV powertrain design, battery health prediction using ML, ADAS integration, cybersecurity strategies, and ECU testing and calibration.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-primary py-10">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Answers to common questions about our internships, dissertations,
            and EV-focused programs.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-slate-200 rounded-xl bg-white"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === idx ? null : idx)
                }
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="font-semibold text-slate-900">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
