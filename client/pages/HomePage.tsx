import { Search } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TabNavigation } from "../components/TabNavigation";
import { SearchDropdown } from "../components/SearchDropdown";
import { CityCard } from "../components/CityCard";

export function HomePage() {
  const cities = [
    {
      id: "jayanagar",
      name: "Jayanagar",
      state: "Bangluru",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F4cc5dfdb5e534c958523f54982c320b6?format=webp&width=800",
    },
    {
      id: "cr-park",
      name: "CR Park",
      state: "Delhi",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2Ff1271d8253b242c391cab9450bcbc239?format=webp&width=800",
    },
    {
      id: "dwarka",
      name: "Dwarka",
      state: "Delhi",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F83aab274ae3f4270b1ee46093e872c53?format=webp&width=800",
    },
  ];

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
            <TabNavigation activeTab="home" />
          </div>
        </div>

        {/* Search Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-[1107px]">
            <div className="w-[332px]">
              <SearchDropdown />
            </div>
            <div className="flex items-center">
              <Search className="w-5 h-5 text-brand-black cursor-pointer hover:text-brand-red transition-colors" />
            </div>
          </div>
        </div>

        {/* Cities Grid */}
        <div className="pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[58px] gap-y-12">
            {cities.map((city) => (
              <CityCard
                key={city.id}
                id={city.id}
                name={city.name}
                state={city.state}
                image={city.image}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
