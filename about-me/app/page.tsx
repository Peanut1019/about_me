import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <nav className="flex w-full max-w-3xl items-center justify-between py-8 px-16 sm:px-8">
        <a
          className="flex items-center gap-2 text-sm font-medium text-zinc-800 transition-colors hover:text-zinc-600 dark:text-zinc-200 dark:hover:text-zinc-400"
          href="/"
        >
          <Image
            className="h-4 w-4"
            src="/JessNlogo.png"
            alt="Jess Nelson logomark"
            width={16}
            height={16}
          />
          About Me
        </a>
      </nav>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="h-[400px] w-[300px]"
          src="/JessN.jpeg"
          alt="Jess Nelson"
          width= {800}
          height={100}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Hello, I am Jess(ica) Nelson.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            I am a Web Developer from the United States.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://github.com/Peanut1019"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="h-[14px] w-4"
              src="/Github.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Github
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://www.linkedin.com/in/jessicanelsonnelson5"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium">
          <h2 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Education
          </h2>
          </div>
          <div className="flex flex-col gap-4 text-base font-medium">
          <h2 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Experience
          </h2>
          </div>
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
      </main>
    </div>
  );
}
