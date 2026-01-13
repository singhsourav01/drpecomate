import { SectionHeader } from "@/components/SectionHeader";
import Vardhaman from "@/assets/gallery/1.Vardhaman College of Engineering, Hydrabad.jpg";
import DYPatil from "@/assets/gallery/2. DY Patil International University, Pune.jpg";
import Industry from "@/assets/gallery/3.Industry Professionals from reputed OEM’s.jpg";

const galleryItems = [
  {
    title: "Vardhaman College of Engineering, Hyderabad",
    description:
      "Collaborative academic engagements showcasing hands-on EV labs, student projects, and faculty interactions.",
    images: [
     Vardhaman,

    ],
  },
  {
    title: "DY Patil International University, Pune",
    description:
      "Industry-aligned training programs and research-driven learning experiences with UG and PG students.",
    images: [
        DYPatil
    ],
  },
  {
    title: "Industry Professionals from Reputed OEMs",
    description:
      "Knowledge-sharing sessions, workshops, and collaborative engagements with experienced automotive and EV professionals.",
    images: [
        Industry
    ],
  },
];

export default function Gallery() {
  return (
    <section className="py-20 bg-slate-50">
      <div className=" ">
        <section className="bg-slate-900 py-20 text-white mb-8">
        <div className="container mx-auto  text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Gallery
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Bridging the gap between conceptual research and industrial
            application. We provide expert consulting for academia and industry
            professionals.
          </p>
        </div>
      </section>

        <div className="space-y-16 mx-8">
          {galleryItems.map((item, idx) => (
            <div key={idx}>
              {/* Title & Description */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 max-w-3xl">
                  {item.description}
                </p>
              </div>

              {/* Image Grid */}
            <div
  className={`grid gap-6 ${
    item.images.length === 1
      ? "grid-cols-1 place-items-center"
      : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
  }`}
>
  {item.images.length > 0 ? (
    item.images.map((img, imgIdx) => (
      <div
        key={imgIdx}
        className={`h-56 rounded-xl overflow-hidden bg-slate-200 ${
          item.images.length === 1 ? "w-full max-w-md" : ""
        }`}
      >
        <img
          src={img}
          alt={`${item.title} ${imgIdx + 1}`}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
    ))
  ) : (
    <div className="h-56 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 text-sm">
      Images coming soon
    </div>
  )}
</div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
