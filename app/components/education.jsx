import React from "react";

const Education = () => {
  return (
    <section id="education" className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
      <h2 className="max-w-xs text-xl lg:text-2xl font-semibold text-[#071013] dark:text-zinc-50 col-span-full place-self-center">
        Education</h2>
      <div className="col-span-full lg:col-span-1 place-self-center text-center">
        <h3>Brigham Young University- Idaho</h3>
        <p>Bachelor of Science in Applied Technology</p>
        <p>Graduated: 2026</p>
      </div>
      <div className="col-span-full lg:col-span-1 place-self-center text-center">
        <h3>Cedar Valley High School</h3>
        <p>High School Diploma</p>
        <p>Graduated: 2021</p>
      </div>
    </section>
  );
};

export default Education;