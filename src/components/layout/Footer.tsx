import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";
import logo from "@/assets/logo/drp solutions.jpg"
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container-max section-padding !py-12 md:!py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center mb-4">
              <div className="">
            <img src={logo} alt="drp logo" height={10} width={80}/>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-[#63ff6b] font-bold text-lg leading-tight">
                  DRP ECOMATE
                </span>
                <span className="text-[10px] text-background/60 tracking-wider uppercase">
                  Solutions
                </span>
              </div>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed mb-4">
              Advancing electric vehicle technology through industry-aligned
              training, cutting-edge lab infrastructure, and engineering R&D
              excellence.
            </p>
            <div className="flex gap-3">
  <a
  href="https://www.linkedin.com/in/drp-ecomate-solutions-a31652339/"
  target="_blank"
  rel="noopener noreferrer"
  className="w-9 h-9 rounded-md bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
  aria-label="LinkedIn"
>
  <Linkedin className="w-4 h-4" />
</a>

       
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { name: "About Us", path: "/" },
                { name: "Courses", path: "/courses" },
                { name: "Lab Setups", path: "/lab-setups" },
                { name: "Engineering R&D", path: "/engineering-rd" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-primary text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>EV Powertrain Training</li>
              <li>Battery Management Systems</li>
              <li>Academic Lab Infrastructure</li>
              <li>R&D Consulting</li>
              <li>Industry Certifications</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
             <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <span>
                  <br />
                  <a
                    href="https://g.co/kgs/7pPquJj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline text-primary"
                  >
                   DRP Ecomate Solutions (Hyderabad)
                  <br/>
                    H No. 2-2-221/43, Sri Sai Surya Enclave, Akalavya Nagar,  
                    Macha Bollarum, Alwal, Hyderabad, Telangana 500010
                  </a>
                </span>
              </li>

              <li className="flex items-center gap-3 text-sm text-background/70">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="mailto:drpecomatesolutions@gmail.com"
                  className="hover:text-primary transition-colors"
                >
                  drpecomatesolutions@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="hover:text-primary transition-colors"
                >
                  +91-9492027713, +91-8985853116
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © {currentYear} DRP ECOMATE Solutions. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-background/50">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
