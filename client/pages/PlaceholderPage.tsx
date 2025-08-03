import { Link } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TabNavigation } from "../components/TabNavigation";

interface PlaceholderPageProps {
  title: string;
  activeTab: string;
}

export function PlaceholderPage({ title, activeTab }: PlaceholderPageProps) {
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
            <TabNavigation activeTab={activeTab} />
          </div>
        </div>

        {/* Placeholder Content */}
        <div className="py-20 text-center">
          <h2 className="text-3xl font-bold text-brand-black mb-4">{title}</h2>
          <p className="text-brand-gray mb-8">
            This page is coming soon. Please continue prompting to fill in this
            page content if you'd like.
          </p>
          <Link to="/" className="text-brand-red hover:underline font-mada">
            Return to Home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
