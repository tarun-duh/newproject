import React from "react";
import { Navigation } from "./Navigation";
import Link from "next/link";

export const Sidebar = () => {
  return (
    <header className="flex flex-col p-2 ">
      <div className="flex justify-center items-center">
        <Link href="/">
          <img src="./logo.png" alt="logo" />
        </Link>
      </div>
      <div className="flex flex-col">
        <Navigation />
      </div>
    </header>
  );
};
