import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft, Clock, Shield, Award, Truck } from "lucide-react";

const SERVICE_DATA = {
  1: {
    title: "Marble & Granite",
    category: "Stone Processing",
    description:
      "At the heart of our operations is our stone division, specializing in the sourcing, processing, and supply of premium marble and granite. From raw blocks to finished slabs, we provide natural stone solutions for architectural, interior, and large-scale construction projects.",
    image: "/images/services1.jpg",
    gallery: [
      "/images/marble/Marble1.jpg",
      "/images/marble/Marble2.jpg",
      "/images/marble/Marble3.jpg",
    ],
    offerings: [
      "Imported and locally processed marble & granite",
      "Custom finishes & cut-to-size products",
      "Supply for mega projects across KSA & GCC",
    ],
    promises: [
      "Superior stone quality & finishing",
      "Direct sourcing from global quarries",
      "Cutting-edge processing facilities in KSA",
      "Reliable supply for mega projects",
    ],
    qualityNote:
      "All products undergo strict quality control to ensure durability and elegance for every project.",
    icon: Award,
  },
  2: {
    title: "General Contracting",
    category: "Construction Services",
    description:
      "We deliver end-to-end contracting solutions with a focus on quality, safety, and timely execution. Combining international standards with regional insight, we are not just building structures — we are building lasting partnerships.",
    image: "/images/services2.jpg",
    gallery: [
      "/images/genaral/construction1.jpg",
      "/images/genaral/construction2.jpg",
      "/images/genaral/construction3.jpg",
    ],
    coreServices: [
      "Construction of large-scale projects (residential, commercial, industrial)",
      "Operations & Maintenance for facilities",
      "Project management tailored to client needs",
    ],
    servicesAndExpertise: [
      "Piping Works: Fabrication, Erection, Welding, Quality Inspection & Commissioning of metallic and nonmetallic piping (Carbon Steel, Stainless Steel, Copper, Alloys, GRP, FRP, PVC, CPVC, etc.)",
      "Maintenance Services: Reactive, preventive, and predictive maintenance services",
      "General Contracting: Managing construction, manpower, materials, and equipment to ensure timely, cost-effective delivery",
      "Design-Build Services: Collaboration with architects and engineers for complete design-to-delivery execution",
      "Pre-Construction Services: Planning, permits, and coordination before project initiation",
      "Construction Management: Overseeing workflows, subcontractors, and quality assurance",
      "Specialized Services: Renovation, remodeling, and site development",
    ],
    commitment:
      "LUXE STONE Company stands committed to delivering world-class quality, safety, and performance across every project.",
    icon: Shield,
  },
  3: {
    title: "Industrial Chemicals",
    category: "Manufacturing & Trading",
    description:
      "Leveraging advanced technologies, we manufacture and trade industrial chemicals that meet international standards of quality and safety. With advanced manufacturing facilities and strict quality controls, we serve a wide range of industries across the Kingdom of Saudi Arabia, the GCC, and global markets.",
    image: "/images/services3.jpg",
    gallery: [
      "/images/chemicals/chemical1.webp",
      "/images/chemicals/chemical2.png",
      "/images/chemicals/chemical3.webp",
    ],
    industries: [
      "Construction & Infrastructure",
      "Manufacturing & Engineering",
      "Oil & Gas",
      "Water & Wastewater Treatment",
      "Energy & Utilities",
      "Consumer Products & Packaging",
    ],
    qualities: [
      "Efficient supply chains",
      "Strict quality control",
      "Sustainable practices",
    ],
    commitment:
      "Committed to delivering high-quality, sustainable, and reliable chemical solutions for industrial and commercial clients.",
    icon: Clock,
  },
  4: {
    title: "General Trading",
    category: "Logistics & Supply",
    description:
      "Our trading division enables the smooth flow of goods and services across multiple sectors. Backed by a robust logistics network and deep market expertise, we facilitate efficient movement and sourcing across the Kingdom and beyond.",
    image: "/images/services4.jpg",
    gallery: [
      "/images/trading/trading1.jpg",
      "/images/trading/trading2.jpg",
      "/images/trading/trading3.jpg",
    ],
    products: [
      "Building materials",
      "Industrial supplies",
      "Consumer goods",
      "Specialized products as per client demand",
    ],
    advantage:
      "This flexibility allows us to serve as a trusted sourcing partner for diverse business needs across multiple sectors.",
    icon: Truck,
  },
};

const ServiceNotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gray-50 px-4">
    <h1 className="text-4xl font-bold text-gray-800 mb-4">Service Not Found</h1>
    <p className="text-gray-500 mb-8">
      The service you're looking for doesn't exist.
    </p>
    <Link
      to="/"
      className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition"
    >
      <ChevronLeft className="w-4 h-4" />
      Back to Services
    </Link>
  </div>
);

const FeatureList = ({ title, items, icon: Icon }) => (
  <div className="mb-10">
    <div className="flex items-center gap-2 mb-4">
      <Icon className="w-5 h-5 text-black" />
      <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
    </div>
    <ul className="space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0" />
          <span className="text-gray-600">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default function ServiceDetail() {
  const { id } = useParams();
  const service = SERVICE_DATA[id];

  // ✅ Scroll to top when page loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!service) return <ServiceNotFound />;

  const {
    title,
    description,
    gallery,
    offerings,
    promises,
    coreServices,
    servicesAndExpertise,
    industries,
    products,
    qualityNote,
    commitment,
    qualities,
    advantage,
    icon: ServiceIcon,
  } = service;

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 px-4">
      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-3xl overflow-hidden p-8 md:p-16">
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li>
              <Link to="/" className="hover:text-black transition">
                Services
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-black">{title}</li>
          </ol>
        </nav>

        {/* --- Image Gallery --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {gallery.map((img, idx) => (
            <div
              key={idx}
              className="rounded-2xl overflow-hidden shadow-lg group"
            >
              <img
                src={img}
                alt={`${title} ${idx + 1}`}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* --- Main Details --- */}
        <article>
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
  <ServiceIcon className="w-8 h-8 sm:w-6 sm:h-6 text-black" />
  <h1 className="text-xl sm:text-3xl xs:text-2xl font-bold text-gray-900">
    {title}
  </h1>
</div>

            <p className="text-gray-700 text-lg leading-relaxed">
              {description}
            </p>
          </header>

          <div className="space-y-8">
            {offerings && (
              <FeatureList title="Our Offerings" items={offerings} icon={Award} />
            )}
            {promises && (
              <FeatureList title="Our Promise" items={promises} icon={Shield} />
            )}
            {coreServices && (
              <FeatureList
                title="Core Services"
                items={coreServices}
                icon={Truck}
              />
            )}
            {servicesAndExpertise && (
              <FeatureList
                title="Services and Expertise Offered"
                items={servicesAndExpertise}
                icon={Shield}
              />
            )}
            {industries && (
              <FeatureList
                title="Industries We Serve"
                items={industries}
                icon={Clock}
              />
            )}
            {products && (
              <FeatureList title="Product Range" items={products} icon={Truck} />
            )}
            {qualities && (
              <FeatureList title="Our Strengths" items={qualities} icon={Award} />
            )}
            {qualityNote && (
              <div className="bg-gray-100 border-l-4 border-black p-6 rounded-r-lg">
                <p className="text-gray-700">
                  <strong>Quality Assurance:</strong> {qualityNote}
                </p>
              </div>
            )}
            {commitment && (
              <div className="bg-gray-50 p-6 rounded-lg shadow-inner">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Our Commitment
                </h3>
                <p className="text-gray-700">{commitment}</p>
              </div>
            )}
            {advantage && (
              <div className="bg-gray-100 border border-gray-300 p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">
                  <strong>Competitive Advantage:</strong> {advantage}
                </p>
              </div>
            )}
          </div>

          <div className="mt-12 flex justify-start">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Services
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
