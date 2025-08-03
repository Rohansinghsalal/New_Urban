import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TabNavigation } from "../components/TabNavigation";

export function InsightsPage() {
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
            <TabNavigation activeTab="insights" />
          </div>
        </div>

        {/* Insights Content */}
        <div className="pb-24">
          <div className="flex gap-20">
            <div className="flex flex-col gap-12 max-w-[500px]">
              <div>
                <h2 className="text-2xl font-bold text-brand-black mb-2">
                  Peripheral Growth in Cities of Gujarat
                </h2>
                <p className="text-base text-brand-gray mb-6">
                  https://coecept.substack.com/p/4-managing-city-expansion-measuring
                </p>
              </div>
              <div className="text-sm text-brand-gray">Issue 4 • 4/9/2025</div>
            </div>

            <div className="flex-1">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/520bc9472cc56c3ad72dc40d9d03d8fffd9c13ce?width=664"
                alt="Gujarat peripheral growth map"
                className="w-full max-w-[252px] h-auto"
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
