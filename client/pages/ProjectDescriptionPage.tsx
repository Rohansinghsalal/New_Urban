import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TabNavigation } from "../components/TabNavigation";

export function ProjectDescriptionPage() {
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>(
    {},
  );

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="min-h-screen bg-white font-mada">
      <Header />

      <main className="max-w-[1280px] mx-auto px-[84px]">
        {/* Title Section */}
        <div className="pt-[17px] pb-14">
          <div className="flex flex-col gap-14">
            <div>
              <div className="text-brand-red text-base font-bold mb-6">
                RESOURCES
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-[40px] leading-[45px] text-brand-black font-mada mb-0">
                    Study of Urban Morphology
                  </h1>
                </div>
                <div className="max-w-[556px]">
                  <p className="text-base text-brand-gray font-mada">
                    A documentation and analysis of diverse urban morphologies
                    (1sq.km. each) across Indian cities to understand land use
                    patterns and their impact on quality of life.
                  </p>
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <TabNavigation activeTab="project-description" />
          </div>
        </div>

        {/* Content Section */}
        <div className="pb-24">
          <div className="max-w-[734px] ml-auto">
            {/* Background Text */}
            <div className="mb-8">
              <p className="text-base text-brand-footer-gray font-mada leading-relaxed">
                India's diverse geography, combined with its rich cultural and
                historical evolution, has given rise to a wide range of
                morphologies in its cities. However, there is limited
                documentation of these spatial patterns. Understanding the
                distinct morphologies – within cities and across cities – shaped
                by topography, climate, and historical development is crucial
                for optimizing land use and intervening in urban areas.
              </p>
            </div>

            {/* Main Project Statement */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-brand-red font-mada leading-relaxed">
                This project aims to document and analyse diverse urban
                morphologies across Indian cities to understand land use
                patterns and their impact on quality of life.
              </h2>
            </div>

            {/* Expandable Sections */}
            <div className="space-y-0">
              {/* Project Methodology */}
              <div className="border-b border-brand-red">
                <button
                  onClick={() => toggleSection("methodology")}
                  className="w-full py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-base font-bold text-brand-red font-mada">
                    Project Methodology
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-brand-black transition-transform ${
                      openSections.methodology ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSections.methodology && (
                  <div className="pb-4">
                    <p className="text-base text-brand-gray font-mada">
                      Our methodology involves systematic documentation and
                      analysis of urban morphologies across selected Indian
                      cities. We use GIS mapping, satellite imagery analysis,
                      and ground-truthing to understand the spatial patterns and
                      their evolution over time.
                    </p>
                  </div>
                )}
              </div>

              {/* Project Outcomes */}
              <div className="border-b border-brand-red">
                <button
                  onClick={() => toggleSection("outcomes")}
                  className="w-full py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-base font-bold text-brand-red font-mada">
                    Project Outcomes
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-brand-black transition-transform ${
                      openSections.outcomes ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSections.outcomes && (
                  <div className="pb-4">
                    <p className="text-base text-brand-gray font-mada">
                      The project will deliver a comprehensive digital
                      repository of urban morphology maps, analytical reports on
                      land use patterns, and policy recommendations for
                      sustainable urban development across Indian cities.
                    </p>
                  </div>
                )}
              </div>

              {/* Project Team */}
              <div className="border-b border-brand-red">
                <button
                  onClick={() => toggleSection("team")}
                  className="w-full py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-base font-bold text-brand-red font-mada">
                    Project Team
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-brand-black transition-transform ${
                      openSections.team ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSections.team && (
                  <div className="pb-4">
                    <p className="text-base text-brand-gray font-mada">
                      Our multidisciplinary team includes urban planners, GIS
                      specialists, and researchers from CEPT University's Centre
                      for Urban Planning and Development Foundation (CUPDF).
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
