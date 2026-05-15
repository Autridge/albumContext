import React from "react";

export default function Greetings() {
  return (
    <section className="pl-10 text-2xl flex items-center gap-2">
      <h1 className="font-bold">Hey %NAME%👋,</h1>
      <h2 className="italic font-medium">Create your own album</h2>
    </section>
  );
}
