"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export const Navigation = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  let NavMenu = [
    { pageName: "Dashboard", Url: "/", img: "./dashboard.png" },
    { pageName: "Earnings", Url: "/earnings", img: "./earnings.png" },
    { pageName: "Tiers", Url: "/tiers", img: "./tiers.png" },
    { pageName: "M-Tools", Url: "/mtools", img: "./mtools.png" },
    { pageName: "Trainings", Url: "/trainings", img: "./training.png" },
    { pageName: "KYC", Url: "/kyc", img: "./kyc.png" },
    { pageName: "LeadLinks", Url: "/leadlinks", img: "./leadlinks.png" },
    { pageName: "RefInfo", Url: "/refinfo", img: "./refinfo.png" },
    { pageName: "Qualify", Url: "/qualify", img: "./qualify.png" },
    { pageName: "Rewards", Url: "/rewards", img: "./rewards.png" },
  ];

  return (
    <>
      {/* Header - only mobile and tablet and laptop */}
      <div className="flex justify-between py-2 px-5 xl:hidden w-full xl:border-l border-[#2c2d33]">
        <div className="flex w-1/2 justify-start items-center">
          <img className="w-[78px] h-[49px]" src="./phonelogo.png" alt="logo" />
        </div>
        <div className="flex w-1/2 justify-end items-center gap-5">
          <img className="w-5 h-5" src="./search.png" alt="search" />
          <img className="w-8 h-8" src="./phonedp.png" alt="profile" />

          {/* Menu toggle button */}
          <button onClick={() => setIsOpen(!isOpen)}>
            <img className="w-5 h-5" src="./menu.png" alt="menu" />
          </button>
        </div>
      </div>

      {/* Mobile/Tablet/Laptop Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-full w-64 bg-[#171821] z-50 transform transition-transform duration-300 xl:hidden
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex justify-between items-center p-4 border-b border-[#2c2d33]">
          <h2 className="text-white text-lg font-semibold">Menu</h2>
          <button onClick={() => setIsOpen(false)}>
            <span className="text-white text-2xl">&times;</span>
          </button>
        </div>
        <nav className="flex flex-col mt-4">
          {NavMenu.map((i) => {
            const isActive = pathname === i.Url;
            return (
              <Link
                key={i.pageName}
                href={i.Url}
                className={`
                  ${
                    isActive
                      ? "bg-[#a9dfd8] text-black"
                      : "bg-[#171821] text-[#818286]"
                  }
                  w-full h-14 flex items-center gap-2 p-5
                `}
                onClick={() => setIsOpen(false)}
              >
                <img src={i.img} alt={i.pageName} className="mr-2 w-5 h-5" />
                {i.pageName}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Dark overlay for mobile/tablet/laptop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 xl:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Desktop Sidebar (XL screens and up only) */}
      <div className="hidden xl:flex xl:flex-col xl:w-64 xl:h-screen bg-[#171821] gap-5 pr-7 ">
        {NavMenu.map((i) => {
          const isActive = pathname === i.Url;
          return (
            <Link
              key={i.pageName}
              href={i.Url}
              className={`
                ${
                  isActive
                    ? "bg-[#a9dfd8] text-black"
                    : "bg-[#171821] text-[#818286]"
                }
                w-full h-14 flex items-center gap-2 p-5 rounded-r-[10px]
              `}
            >
              <img src={i.img} alt={i.pageName} className="mr-2 w-5 h-5" />
              {i.pageName}
            </Link>
          );
        })}
      </div>
    </>
  );
};
