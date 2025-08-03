import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TabNavigation } from "../components/TabNavigation";

export function DisclaimerPage() {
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
                    A documentation and analysis of diverse urban morphologies (1sq.km. each) across Indian cities to understand land use patterns and their impact on quality of life.
                  </p>
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <TabNavigation activeTab="disclaimer" />
          </div>
        </div>

        {/* Disclaimer Content */}
        <div className="pb-24">
          <div className="max-w-[764px]">
            <div className="text-base text-brand-gray font-mada leading-relaxed space-y-6">
              <div>
                <strong>Study of Urban Morphology | CUPDF</strong>
              </div>

              <p>
                Study of Urban Morphology © 2025 by CUPDF is licensed
                under CC BY 4.0. To view a copy of this license, visit
                https://creativecommons.org/licenses/by/4.0/
              </p>

              <p>
                These maps were created by CUPDF in June 2025 and are made
                available as an open-access resource for general reference and
                academic or non-commercial purposes.
              </p>

              <p>
                These maps are created using the Geographic Coordinate System
                (GCS), which positions the spatial layers on a spherical model
                of Earth. The information is accurately represented using
                latitude and longitude; however, it may cause the maps to appear
                slightly skewed when displayed on a flat surface or printed on
                paper.
              </p>

              <p>
                These maps are designed for printing at A1/A0 paper size, on a
                scale of 1:50,000. These maps are designed for high-resolution
                output and can be zoomed in or printed at scales up to 1:10,000
                without significant loss of quality
              </p>

              <div>
                <p>
                  <strong>
                    The data used to create these maps and diagrams are taken
                    from the following sources (last accessed in June 2025):
                  </strong>
                </p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>
                    Administrative boundary - verified government websites, open
                    city portal, published government documents, official open
                    data portals, and ESRI data portal
                  </li>
                  <li>
                    Building footprints - Google Open Buildings Dataset, 2023
                  </li>
                  <li>
                    Streets, Water and Railway Lines - OpenStreetMap Dataset,
                    last updated in June 2025
                  </li>
                  <li>Contours - SRTM DEM Dataset, 2014</li>
                </ul>
              </div>

              <p>
                The accuracy and precision of the datasets correspond to the
                specifications defined by the original sources. All necessary
                attributions have been provided in accordance with the
                respective licenses. Users are advised to refer to the original
                licensing terms for any additional obligations.
              </p>

              <p>
                No independent on-ground verification was undertaken by CUPDF.
              </p>

              <p>
                This study does not contain or use any classified, sensitive, or
                restricted data as defined by the Indian Government. Users are
                solely responsible for ensuring that their use of this study
                complies with the National Map Policy, 2005 (Survey of India),
                The Guidelines for acquiring and producing Geospatial Data and
                Geospatial Data Services including Maps 2021, National
                Geospatial Policy 2022, Information Technology Act, 2000, The
                Copyright Act, 1957, or any other applicable laws, rules, or
                regulations as may apply to the collection, processing, display,
                or distribution of geospatial data within the territory of
                India.
              </p>

              <div>
                <p>
                  <strong>Unless explicitly permitted:</strong>
                </p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>
                    Users should not use these maps for military, defense, or
                    navigation purposes requiring high accuracy.
                  </li>
                  <li>
                    Users should not misrepresent or alter boundaries that may
                    cause political or legal sensitivities.
                  </li>
                  <li>
                    Users must not remove any attribution or license information
                    embedded within the map.
                  </li>
                </ul>
              </div>

              <p>
                Users accept full responsibility for any actions or consequences
                resulting from the use of this study. Users agree to indemnify
                and hold harmless the creators, compilers, and distributors of
                this map from any claims, demands, or legal actions, including
                those arising from non-compliance with Indian laws or
                international data usage standards.
              </p>

              <p>
                The study may incorporate copyrightable material from
                open-source providers under permissible license terms. The
                transformation, combination, and enhancements applied in this
                work are original and may themselves constitute a new
                copyrightable expression. However, to the extent required under
                Indian copyright law (Copyright Act, 1957), any proprietary
                rights of the original data sources remain unaffected. This
                Composite Work is made available under the CC BY 4.0, unless
                otherwise stated.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
