import { useState } from "react";

export default function Sidebar() {
  const [openDropdown, setOpenDropdown] = useState(null);

  const menu = [
    {
      name: "Dashboard",
      submenu: null,
    },
    {
      name: "Configuration",
      submenu: ["General Settings", "User Settings", "System Settings"],
    },
    {
      name: "Online Data",
      submenu: null,
    },
    {
      name: "RFQ",
      submenu: ["Create RFQ", "View RFQ", "RFQ History"],
    },
    {
      name: "Online Enrollment",
      submenu: null,
    },
    {
      name: "Cash Deposit Balance",
      submenu: null,
    },
    {
      name: "VAS",
      submenu: null,
    },
    {
      name: "Reports And Analysis",
      submenu: null,
    },
    {
      name: "Utility",
      submenu: null,
    },
    {
      name: "Claim Intimation",
      submenu: null,
    },
    {
      name: "Claim Submission",
      submenu: null,
    },
    {
      name: "Online Payment Status",
      submenu: null,
    },
    {
      name: "Natural Submission",
      submenu: null,
    },
  ];

    // Toggle dropdown for submenu
    const toggleDropdown = (index) => {
      setOpenDropdown(openDropdown === index ? null : index);
    };

  return (
    <div className="w-64 min-h-screen bg-linear-to-b from-gray-800 to-gray-900 text-white p-4">
      <h1 className="text-xl font-bold mb-6">Dashboard</h1>
      <ul className="space-y-3">
        {menu.map((item, i) => (
          <li key={i}> 
          {/* Menu item with optional submenu*/}
            <div
              className="hover:bg-gray-700 px-3 py-2 rounded cursor-pointer text-sm flex justify-between items-center"
              onClick={() => item.submenu && toggleDropdown(i)}
            >
              {item.name}
              {item.submenu && (
                <span className={`ml-2 transition-transform ${openDropdown === i ? "rotate-180" : ""}`}>
                  ▼
                </span>
              )}
            </div>
            {item.submenu && openDropdown === i && (
              <ul className="ml-4 mt-2 space-y-1 border-l border-gray-600 pl-3">
                {item.submenu.map((sub, j) => (
                  <li
                    key={j}
                    className="hover:bg-gray-700 px-2 py-1 rounded cursor-pointer text-xs text-gray-300"
                  >
                    {sub}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
