import React from "react";
import { Navigation } from "./Navigation";
import Link from "next/link";

export const Sidebar = () => {
  return (
    <header className=" flex flex-col md:py-2 md:pr-2 ">
      <div className="flex justify-center items-center">
        <Link className="hidden xl:block" href="/">
          <img src="./logo.png" alt="logo" />
        </Link>
      </div>
      <div className="flex flex-col p-1 md:pt-5 md:pr-5 gap-5">
        <Navigation />
      </div>
    </header>
  );
};
