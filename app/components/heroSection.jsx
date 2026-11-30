"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./tabButton.jsx";
import Education from "./education.jsx";
import Experience from "./expirience.jsx";
import Skillset from "./skilset.jsx";

const TAB_DATA = [
  {
    id: "education",
    label: "Education",
    content: <Education />
  },
  {
    id: "experience",
    label: "Experience",
    content: <Experience />
  },
  {
    id: "skillset",
    label: "Skillset",
    content: <Skillset />
  }
]

const HeroSection = () => {
  const [tab, setTab] = useState("Education");
    const [isPending, startTransition] = useTransition();
  
    const handleTabChange = (id) => {
      startTransition(() => {
        setTab(id);
      });
    };
    return (
    <div className="mx-width-[800px] gap-4 mt-8 items-center font-medium sm:flex-row place-self-center">
        <div className=" gap-4 text-base font-medium place-self-center mt-8 h-full">
          <TabButton selectTab={() => handleTabChange ("education")} active={tab === "education"}>Education</TabButton>
          <TabButton selectTab={() => handleTabChange ("experience")} active={tab === "experience"}>Experience</TabButton>
          <TabButton selectTab={() => handleTabChange ("skillset")} active={tab === "skillset"}>Skillset</TabButton>
          </div>
          <div className=" gap-4 text-base font-medium place-self-center mt-8 h-[400px]">
          {TAB_DATA.find((t) => t.id === tab)?.content}
        </div>
       </div>
  );
};

export default HeroSection;