import { Link, useLocation } from "react-router-dom";

interface TabNavigationProps {
  activeTab?: string;
}

export function TabNavigation({ activeTab }: TabNavigationProps) {
  const location = useLocation();

  const tabs = [
    { id: "home", label: "Home", path: "/" },
    {
      id: "project-description",
      label: "Project Description",
      path: "/project-description",
    },
    {
      id: "compare-features",
      label: "Compare Features",
      path: "/compare-features",
    },
    { id: "insights", label: "Insights", path: "/insights" },
    { id: "disclaimer", label: "Disclaimer", path: "/disclaimer" },
    { id: "events", label: "Events", path: "/events" },
  ];

  const isActive = (tabId: string, tabPath: string) => {
    if (activeTab) return activeTab === tabId;
    return location.pathname === tabPath;
  };

  return (
    <div className="flex items-center gap-4">
      {tabs.map((tab) => (
        <Link key={tab.id} to={tab.path} className="relative px-[10px] py-2">
          {isActive(tab.id, tab.path) ? (
            <div className="relative">
              <div className="bg-brand-red text-white px-4 py-2 text-sm font-mada">
                {tab.label}
              </div>
            </div>
          ) : (
            <div className="relative">
              <div className="text-brand-black px-4 py-2 text-sm font-mada hover:text-brand-red transition-colors">
                {tab.label}
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-black"></div>
            </div>
          )}
        </Link>
      ))}
    </div>
  );
}
