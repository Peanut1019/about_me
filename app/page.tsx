"use client";
import Image from "next/image";
import React, { useTransition, useState } from "react";
import type { Metadata } from "next";
import { Autour_One } from "next/font/google";
import Navbar from "./components/navbar.jsx";
import HeroSection from "./components/heroSection.jsx"
import Projects from "./components/projects.jsx";
import EmailSection from "./components/contact.jsx";
import Footer from "./components/footer.jsx";
import Certificate from "./components/certificates.jsx";
import FunSkills from "./components/funSkills.jsx";


export default function About() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Navbar />
      <main className="flex flex-1 mt-26 w-full flex-col items-center justify-between py-4 px-16 bg-white dark:bg-black sm:items-start">
        <div className="rounded-full bg-[#B2DBD9] h-[267px] w-[200px] relative place-self-center">
        <Image
          className="absolute rounded-full object-cover"
          src="/JessN.jpeg"
          alt="Jess Nelson"
          width= {200}
          height={230}
          priority
        />
        </div>
        <div id = "about" className="flex flex-col items-center text-center place-self-center py-2">
          <h1 className="text-3xl font-semibold leading-10 text-[#071013] dark:text-zinc-50">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#547AA5] to-[#B2DBD9]">
              Hello, I am{" "}
            </span>
            Jess(ica) Nelson.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            I am a Web Developer from the United States.
          </p>
        </div>
        <div className="flex flex-col gap-5 text-base font-medium sm:flex-row place-self-center">
          <a
            className="flex h-16 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#547AA5] to-[#B2DBD9] px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://github.com/Peanut1019"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="h-[14px] w-4"
              src="/Github.svg"
              alt="Github logo"
              width={16}
              height={14}
            />
            Github
          </a>
          <a
            className="flex h-16 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B2DBD9] to-[#547AA5] px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://www.linkedin.com/in/jessicanelsonnelson5"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
        <div className="flex flex-col gap-6 text-base font-medium place-self-center mt-8 h-full mx-width-[800px]">
    <HeroSection />
        </div>
       <div className="flex flex-col gap-6 text-base font-medium place-self-center mt-8 h-full mx-width-[800px]">
        <Projects />
        <Certificate />
        <FunSkills />
        <EmailSection />
       </div>
      <Footer />
      </main>
    </div>
  );
}