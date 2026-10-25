import Image from "next/image";
import type { Metadata } from "next";
import Education from "./components/education.jsx";
import { Autour_One } from "next/font/google";
import Navbar from "./components/navbar.jsx";

export default function About() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Navbar />
      <main className="flex flex-1 mt-26 w-full max-w-3xl flex-col items-center justify-between py-4 px-16 bg-white dark:bg-black sm:items-start">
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
        <div className="flex flex-col items-center gap-5 text-center place-self-center">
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
        <div className="flex flex-col gap-4 text-base font-medium place-self-center">
          <Education />
          </div>
      </main>
    </div>
  );
}

export function Experience() {
  return (
<div className="flex flex-col gap-4 text-base font-medium">
          <h2 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Experience
          </h2>
          </div>
          );
        }
export function Skillset() {
  return (
<div className="flex flex-col gap-4 text-base font-medium">
          <h2 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Skillset
          </h2>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            While learning to code and working with many different people and in different enviroments, I have developed these soft skills:
          </p>
          <ul className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            <li>Communication- I am able to communicate my ideas to technical and non-technical audiences.</li>
            <li>Teamwork- I have the ability to collaborate effectively in settings that include people from diverse backgrounds.</li>
            <li>Problem Solving- I have strong analytical, troubleshooting, and problem-solving skills</li>
            <li>Adaptability- I can adjust to new situations and learn new skills quickly.</li>
            <li>Time Management- I have the ability to move quickly, manage multiple priorities, and iterate without sacrificing quality.</li>
            <li>Self-Starter- I am intrinsically motivated to take initiative and drive projects forward.</li>
            <li>Detail-Oriented- I pay close attention to detail and ensure high-quality output in all my work.</li>
          </ul>
          </div>
          );
        }