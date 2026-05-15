import React from "react";
import UIMode from "./UIMode";

export default function Header() {
  return (
    <div className="p-10 flex items-center justify-between">
      <h1 className="font-medium text-3xl">
        album<span className="font-display font-bold italic">Context</span>
      </h1>
      <div className="w-[56%] bg-primary-light-100 h-0.5 "></div>
      <div>
        <UIMode />
      </div>
    </div>
  );
}
