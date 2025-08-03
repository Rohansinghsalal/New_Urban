import { useParams, Link } from "react-router-dom";
import { ChevronLeft, Download, ChevronRight } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TabNavigation } from "../components/TabNavigation";

export function CityDetailPage() {
  const { cityId } = useParams<{ cityId: string }>();

  // Mock data for the new urban morphology study
  const cityData = {
    jayanagar: {
      name: "Jayanagar",
      state: "Bangluru",
      description:
        "Jayanagar is one of the oldest predominantly residential layout in Bengaluru. It is metro corridor and is characterized by large trees and green corridors formed by dominant building typology is low-rise apartment buildings and bungalows. The street network is an orthogonal grid with",
      mainImage:
        "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F2111dfe2416f41f8a6ad9b3e56d96472?format=webp&width=800",
      keymap:
        "https://cdn.builder.io/o/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F961e7d99f7154be8bdaecaf9f47fd091?alt=media&token=0c293d96-05ca-41d6-b161-6186086a2478&apiKey=b584c0acca434ac68aa7f53fafe7d24b",
      statisticsBar:
        "https://cdn.builder.io/o/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F57c440703b594484a522c8e0c18cb540?alt=media&token=3cb3c4d7-3275-4d51-9e81-2c87acb8da6b&apiKey=b584c0acca434ac68aa7f53fafe7d24b",
      analysisImages: {
        publicRealm:
          "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2Fe568ffc6ecc1423bae0e685659d2a124?format=webp&width=800",
        streetNetwork:
          "https://cdn.builder.io/o/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2Ffad7abdf1951453283a83ce4759e1e76?alt=media&token=59cf5aed-8a91-49c9-84cf-8d7bc2987f4e&apiKey=b584c0acca434ac68aa7f53fafe7d24b",
        buildingFootprints:
          "https://cdn.builder.io/o/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F61d05d2374ee4dc5a56a31b703010074?alt=media&token=c1617417-43d8-4e31-bfaf-64b2414c8980&apiKey=b584c0acca434ac68aa7f53fafe7d24b",
        publicRealm3D:
          "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F876c8f3322f448d3bdfc0547ee81ef2b?format=webp&width=800",
      },
      isometricView:
        "https://cdn.builder.io/o/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F1289e512f2cb4cdb92f6f68fe989481d?alt=media&token=72827d25-3a3f-4861-9815-af22442bcc53&apiKey=b584c0acca434ac68aa7f53fafe7d24b",
    },
    "cr-park": {
      name: "CR Park",
      state: "Delhi",
      description:
        "CR Park is a well-planned residential colony in South Delhi, known for its Bengali cultural influence and community spaces with distinctive urban morphology.",
      mainImage:
        "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2Fa7010e70b1c44e9b9e14ea3610c7c0fe?format=webp&width=800",
      keymap:
        "https://cdn.builder.io/o/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F961e7d99f7154be8bdaecaf9f47fd091?alt=media&token=0c293d96-05ca-41d6-b161-6186086a2478&apiKey=b584c0acca434ac68aa7f53fafe7d24b",
      statisticsBar:
        "https://cdn.builder.io/o/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F80221407332e4dc6b19a8f3dd15cb34d?alt=media&token=60bdf67c-3212-4434-9912-74beed0ca6d6&apiKey=b584c0acca434ac68aa7f53fafe7d24b",
      analysisImages: {
        publicRealm:
          "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F8ceff1c2162f442580967b4a66d4fe76?format=webp&width=800",
        streetNetwork:
          "https://cdn.builder.io/o/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2Fbf75f6cebcec4744982ec2a50e095d77?alt=media&token=8a1cc461-15ff-4451-8e0e-7f3be6a55bca&apiKey=b584c0acca434ac68aa7f53fafe7d24b",
        buildingFootprints:
          "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2Ffef48c7ce1c446b991e8b61e5fa15cae?format=webp&width=800",
        publicRealm3D:
          "https://cdn.builder.io/o/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F05b77ab0b85745068cc5b9fe6ce0a913?alt=media&token=0928ccba-d06f-4ab5-92bf-5e60f378eeb0&apiKey=b584c0acca434ac68aa7f53fafe7d24b",
      },
      isometricView:
        "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F73cdb94744e3482d9e5935795269a9a0?format=webp&width=800",
    },
    dwarka: {
      name: "Dwarka",
      state: "Delhi",
      description:
        "Dwarka is a planned city and administrative sub-division located in South West Delhi, known for its modern infrastructure and wide roads with contemporary urban planning.",
      mainImage:
        "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F2a287ac6140c49978b634fee5d893bf8?format=webp&width=800",
      keymap:
        "https://cdn.builder.io/o/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2Fd6dde32f65e04c5ea4d591a59c8f1ecf?alt=media&token=49ac44d0-51f7-4eb6-bd39-29ce9bd98076&apiKey=b584c0acca434ac68aa7f53fafe7d24b",
      statisticsBar:
        "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F73cdb94744e3482d9e5935795269a9a0?format=webp&width=800",
      analysisImages: {
        publicRealm:
          "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2Fe568ffc6ecc1423bae0e685659d2a124?format=webp&width=800",
        streetNetwork:
          "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F876c8f3322f448d3bdfc0547ee81ef2b?format=webp&width=800",
        buildingFootprints:
          "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2Fa7010e70b1c44e9b9e14ea3610c7c0fe?format=webp&width=800",
        publicRealm3D:
          "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2F8ceff1c2162f442580967b4a66d4fe76?format=webp&width=800",
      },
      isometricView:
        "https://cdn.builder.io/api/v1/image/assets%2Fb584c0acca434ac68aa7f53fafe7d24b%2Ffef48c7ce1c446b991e8b61e5fa15cae?format=webp&width=800",
    },
  };

  const city = cityData[cityId as keyof typeof cityData];

  if (!city) {
    return (
      <div className="min-h-screen bg-white font-mada">
        <Header />
        <main className="max-w-[1280px] mx-auto px-[84px] py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-brand-black mb-4">
              City Not Found
            </h1>
            <Link to="/" className="text-brand-red hover:underline">
              Return to Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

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
            <TabNavigation activeTab="home" />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col gap-[116px] pb-24">
          {/* Content Section */}
          <div className="relative">
            {/* Back Button */}
            <div className="flex items-center gap-6 mb-[22px]">
              <Link
                to="/"
                className="flex items-center gap-2 text-brand-red font-bold text-xs hover:underline"
              >
                <ChevronLeft className="w-3 h-3" />
                BACK
              </Link>
            </div>

            {/* City Info and Download */}
            <div className="flex justify-between items-end gap-24 mb-[22px]">
              <div className="flex flex-col gap-1">
                <h2 className="text-[40px] text-[#434345] font-light leading-normal">
                  {city.name}
                </h2>
                <p className="text-2xl text-[#434345] font-light">
                  {city.state}
                </p>
              </div>
              <div className="max-w-[586px]">
                <p className="text-base text-[#707070] font-mada leading-normal mb-6">
                  {city.description}
                </p>
              </div>
              <div className="flex items-center gap-3 border-b-2 border-[#414143] pb-1">
                <span className="text-base text-black font-mada">
                  Download PDF
                </span>
                <Download className="w-4 h-4 text-black" />
              </div>
            </div>

            {/* Layout Container */}
            <div className="relative">
              {/* Keymap - Top Left */}
              <div className="absolute top-0 left-0 w-[184px] h-[184px]">
                <img
                  src={city.keymap}
                  alt={`${city.name} location map`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Main Content Area */}
              <div className="ml-[262px] flex flex-col gap-[54px]">
                {/* Main Map with Navigation */}
                <div className="flex items-center gap-[42px]">
                  <img
                    src={city.mainImage}
                    alt={`${city.name} figure ground map`}
                    className="w-[586px] h-[586px] object-cover"
                  />
                  <ChevronRight className="w-[42px] h-6 text-brand-gray cursor-pointer hover:text-brand-red transition-colors" />
                </div>

                {/* Statistics Bar */}
                <div className="w-[586px]">
                  <img
                    src={city.statisticsBar}
                    alt={`${city.name} statistics`}
                    className="w-full h-auto"
                  />
                </div>
              </div>

              {/* Analysis Images Row */}
              <div className="flex items-center justify-center gap-[83px] mt-[54px] mb-[116px]">
                <div className="flex flex-col items-center gap-[10px]">
                  <img
                    src={city.analysisImages.publicRealm}
                    alt="Public Realm Analysis"
                    className="w-[169px] h-[169px] object-cover"
                  />
                  <span className="text-sm text-[#414143] font-mada">
                    Public Realm
                  </span>
                </div>
                <div className="flex flex-col items-center gap-[10px]">
                  <img
                    src={city.analysisImages.streetNetwork}
                    alt="Street Network Analysis"
                    className="w-[169px] h-[169px] object-cover"
                  />
                  <span className="text-sm text-[#414143] font-mada">
                    Length of Street Network
                  </span>
                </div>
                <div className="flex flex-col items-center gap-[10px]">
                  <img
                    src={city.analysisImages.buildingFootprints}
                    alt="Building Footprints Analysis"
                    className="w-[169px] h-[169px] object-cover"
                  />
                  <span className="text-sm text-[#414143] font-mada">
                    Building Footprints
                  </span>
                </div>
                <div className="flex flex-col items-center gap-[10px]">
                  <img
                    src={city.analysisImages.publicRealm3D}
                    alt="Public Realm 3D Analysis"
                    className="w-[169px] h-[169px] object-cover"
                  />
                  <span className="text-sm text-[#414143] font-mada">
                    Public Realm
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Isometric View */}
          <div className="flex justify-center">
            <img
              src={city.isometricView}
              alt={`${city.name} isometric view`}
              className="w-[1003px] h-[581px] object-cover"
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
