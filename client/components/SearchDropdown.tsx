import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function SearchDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const cities = [
    { id: "jayanagar", name: "Jayanagar" },
    { id: "cr-park", name: "CR Park" },
    { id: "dwarka", name: "Dwarka" },
  ];

  const handleCitySelect = (cityId: string) => {
    setIsOpen(false);
    navigate(`/city/${cityId}`);
  };

  return (
    <div className="relative w-full">
      {/* Search Bar */}
      <div
        className="flex items-center bg-brand-border-gray h-[45px] px-4 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="flex-1 text-brand-black font-mada text-base">
          Select City
        </span>
        <ChevronDown className="w-4 h-4 text-brand-black" />
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 shadow-lg z-10 max-h-60 overflow-y-auto">
          <div className="p-2">
            {cities.map((city) => (
              <div
                key={city.id}
                className="px-3 py-2 hover:bg-gray-50 cursor-pointer text-brand-black font-mada"
                onClick={() => handleCitySelect(city.id)}
              >
                {city.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
