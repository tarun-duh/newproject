"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Navigation = () => {
  const pathname = usePathname();

  let NavMenu = [
    { pageName: "Dashboard", Url: "/dashboard", img: "./dashboard.png" },
    { pageName: "Earnings", Url: "/earnings", img: "./earnings.png" },
    { pageName: "Tiers", Url: "/tiers", img: "./tiers.png" },
    { pageName: "M-Tools", Url: "/mtools", img: "./mtools.png" },
    { pageName: "Trainings", Url: "/trainings", img: "./training.png" },
    { pageName: "KYC", Url: "/kyc", img: "./dashboard.png" },
    { pageName: "LeadLinks", Url: "/leadlinks", img: "./leadlinks.png" },
    { pageName: "RefInfo", Url: "/refinfo", img: "./refinfo.png" },
    { pageName: "Qualify", Url: "/qualify", img: "./qualify.png" },
    { pageName: "Rewards", Url: "/rewards", img: "./rewards.png" },
  ];

  return NavMenu.map((i) => {
    const isActive = pathname === i.Url;

    return (
      <Link
        key={i.pageName}
        href={i.Url}
        className={`${isActive ? "bg-[#a9dfd8]" : "bg-[#171821]"} 
        w-full rounded-br-2xl rounded-tr-2xl 
        h-14 flex justify-start text-[#818286] items-center gap-2 p-5`}
      >
        <img src={i.img} alt="" className="mr-2" />
        {i.pageName}
      </Link>
    );
  });
};
