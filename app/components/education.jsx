import React from "react";

const Education = () => {
  return (
    <section id="education" className="flex flex-col gap-4 text-base place-self-center mt-8 h-full mx-width-[800px] items-center text-center">
        <div>
        <a href="/certs/Bachelor's_eDiploma.pdf" target="_blank" rel="noopener noreferrer" className="text-[#547AA5] hover:underline"><h3>Bachelor of Science in Applied Technology</h3></a>
        <p>Brigham Young University- Idaho</p>
        <p>Graduated: 2026</p>
        </div>
        <div>
        <a href="/certs/Assosiate_eDiploma.pdf" target="_blank" rel="noopener noreferrer" className="text-[#547AA5] hover:underline"><h3>Assosiate of Science in Applied Technology</h3></a>
        <p>Brigham Young University- Idaho</p>
        <p>Graduated: 2025</p>
        </div>
        <div>
        <h3 className="text-[#547AA5]">High School Diploma</h3>
        <p>Cedar Valley High School</p>
        <p>Graduated: 2021</p>
        </div>
    </section>
  );
};

export default Education;