import React from "react";
import Link from "next/link";

const Projects = () => {
  return (
    <section id="projects" className="grid gap-4 md:grid-cols-1 lg:grid-cols-2 place-self-center mx-width-[800px]">
      <h2 className="text-2xl font-bold text-center col-span-full">My Projects</h2>
      <div className="col-span-full flex flex-wrap justify-center gap-4 mb-4">
      <button className="bg-[#547AA5] text-white px-4 py-2 rounded-md place-self-center hover:bg-[#3B5A7A] transition-all duration-300">
        <Link href="/">All</Link>
      </button>
      <button className="bg-[#547AA5] text-white px-4 py-2 rounded-md place-self-center hover:bg-[#3B5A7A] transition-all duration-300">
        <Link href="/">HTML</Link>
      </button>
      <button className="bg-[#547AA5] text-white px-4 py-2 rounded-md place-self-center hover:bg-[#3B5A7A] transition-all duration-300">
        <Link href="/">TypeScript</Link>
      </button>
      <button className="bg-[#547AA5] text-white px-4 py-2 rounded-md place-self-center hover:bg-[#3B5A7A] transition-all duration-300">
        <Link href="/">Other</Link>
      </button>
      </div>
      <div className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center h-[500px]">
      <div style={{ background: `url('/momsfav.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }} className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center bg-cover bg-center h-[200px] w-[500px] rounded-t-xl group">
      <div className="overlay flex items-center justify-center h-[200px] bg-black opacity-50 rounded-t-xl hidden group-hover:flex group-hover:bg-opacity-90 transition-all duration-500">
        <Link href="/" className="text-white h-10 w-10s mr-2 cursor-pointer hover:text-[#547AA5]">
          👁️
        </Link>
        <Link href="https://github.com/Peanut1019/momsfav" target="_blank" rel="noopener noreferrer" className="text-white h-10 w-10 cursor-pointer hover:text-[#547AA5]">
          🔗
        </Link>
      </div>
      </div>
      <div className="max-w-md background-color: #f0f0f0;leading-8 col-span-full md:col-span-1 place-self-center rounded-b-xl">
        <h3>Mom's Favorite Recipes</h3>
        <p>A collection of recipies that is meant to be added to by users. Original recipies are from my grandmother and others. Recipes are organized by category and include instructions and serving sizes.</p>
      </div>
        </div>
      <div className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center h-[500px]">
      <div style={{ background: `url('/TaskerPro.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }} className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center bg-cover bg-center h-[200px] w-[500px] rounded-t-xl group">
      <div className="overlay flex items-center justify-center h-[200px] bg-black opacity-50 rounded-t-xl hidden group-hover:flex group-hover:bg-opacity-90 transition-all duration-500">
        <Link href="https://github.com/Peanut1019/kotlinmodule" target="_blank" rel="noopener noreferrer" className="text-white h-10 w-10 cursor-pointer hover:text-[#547AA5]">
          🔗
        </Link>
      </div>
      </div>
      <div className="max-w-md background-color: #f0f0f0; leading-8 col-span-full md:col-span-1 place-self-center rounded-b-xl">
      <h3>Task Manager</h3>
    <p>In order to learn Kotlin, I built a simple task manager application that allows users to create, edit, and delete tasks.</p>
    </div>
    </div>
    <div className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center h-[500px]">
      <div style={{ background: `url('/handcrafted.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }} className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center h-[200px] w-[500px] bg-cover bg-center rounded-t-xl group">
      <div className="overlay flex items-center justify-center h-[200px] bg-black opacity-50 rounded-t-xl hidden group-hover:flex group-hover:bg-opacity-90 transition-all duration-500">
        <Link href="https://handcrafted-haven-six-omega.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-white h-10 w-10s mr-2 cursor-pointer hover:text-[#547AA5]">
          👁️
        </Link>
        <Link href="https://github.com/giuseppebrandi-byui/handcrafted-haven" target="_blank" rel="noopener noreferrer" className="text-white h-10 w-10 cursor-pointer hover:text-[#547AA5]">
          🔗
        </Link>
      </div>
      </div>
      <div className="max-w-md background-color: #f0f0f0;leading-8 col-span-full md:col-span-1 place-self-center rounded-b-xl">
        <h3>Handcrafted Haven</h3>
        <p>This is an e-commerce website for a small business that sells handmade crafts. I worked as part of an international team to develop the site and implement the necessary features.</p>
      </div>
        </div>
      <div className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center h-[500px]">
      <div style={{ background: `url('/recordio.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }} className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center bg-cover bg-center h-[200px] w-[500px] rounded-t-xl group">
      <div className="overlay flex items-center justify-center h-[200px] bg-black opacity-50 rounded-t-xl hidden group-hover:flex group-hover:bg-opacity-90 transition-all duration-500">
        <Link href="https://github.com/Peanut1019/Recordio" target="_blank" rel="noopener noreferrer" className="text-white h-10 w-10 cursor-pointer hover:text-[#547AA5]">
          🔗
        </Link>
      </div>
      </div>
      <div className="max-w-md background-color: #f0f0f0; leading-8 col-span-full md:col-span-1 place-self-center rounded-b-xl">
      <h3>Recordio</h3>
    <p>In order to become accustomed to using Swift, I created a project with a few views, some local data handling, and implemented a few package dependancies. The app is a simple audio recording app that allows you to record multiple tracks at once and save them to your device. It also allows you to play back the recordings and delete them if you want.

</p>
    </div>
    </div>
    <div className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center h-[500px]">
      <div style={{ background: `url('/Mellow.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }} className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center bg-cover bg-center h-[200px] w-[500px] rounded-t-xl group">
      <div className="overlay flex items-center justify-center h-[200px] bg-black opacity-50 rounded-t-xl hidden group-hover:flex group-hover:bg-opacity-90 transition-all duration-500">
        <Link href="https://github.com/Peanut1019/project330" target="_blank" rel="noopener noreferrer" className="text-white h-10 w-10 cursor-pointer hover:text-[#547AA5]">
          🔗
        </Link>
      </div>
      </div>
      <div className="max-w-md background-color: #f0f0f0; leading-8 col-span-full md:col-span-1 place-self-center rounded-b-xl">
      <h3>Mellow Yeller</h3>
    <p>An app that allows users to read, write, and destroy their thoughts. It also offers affirmations and a mood tracker to help users manage their mental health.

</p>
    </div>
    </div>
    <div className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center h-[500px]">
      <div style={{ background: `url('/scoots-logo.webp')`, backgroundSize: 'cover', backgroundPosition: 'center' }} className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center bg-cover bg-center h-[200px] w-[500px] rounded-t-xl group">
      <div className="overlay flex items-center justify-center h-[200px] bg-black opacity-50 rounded-t-xl hidden group-hover:flex group-hover:bg-opacity-90 transition-all duration-500">
        <Link href="https://github.com/Peanut1019/wdd230/tree/main/project" target="_blank" rel="noopener noreferrer" className="text-white h-10 w-10 cursor-pointer hover:text-[#547AA5]">
          🔗
        </Link>
      </div>
      </div>
      <div className="max-w-md background-color: #f0f0f0; leading-8 col-span-full md:col-span-1 place-self-center rounded-b-xl">
      <h3>Scoots</h3>
    <p>A vehicle rental website that allows users to browse and rent vehicles. It also includes contact information and maps of the locations of the vehicles and expiriences.

</p>
    </div>
    </div>
    </section>
  );
}

export default Projects;