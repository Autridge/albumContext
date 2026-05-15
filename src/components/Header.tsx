import React from "react";

export default function Header() {
  return (
    <div className="p-10 flex items-center justify-between">
      <h1 className="font-medium text-3xl">
        album<span className="font-display font-bold italic">Context</span>
      </h1>
      <div className="w-[80%] border border-primary-light-100 "></div>
      {/* <div className="flex items-center gap-3">
        <h1>How should we call you?</h1>
        <input className="border rounded-md" type="text" />
      </div> */}
    </div>
  );
}
