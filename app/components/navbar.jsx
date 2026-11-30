"use client";
import React, {useState} from "react";
import MenuOverlay from "./menuOverlay";
import Image from "next/image";

const Navbar = () => {
    const [navbarOpen, setNavbarOpen] = useState(false);
   
    return (
    <nav className="fixed top-0 left-0 right-0 z-10 bg-[#8c995a] flex w-full items-center justify-between py-6 px-6 sm:px-8">
      <div className="flex items-center gap-6">
      <Image className="place-self-center" src="/JessNlogo.png" alt="Jess Nelson logomark" width={60} height={60} />
      <a href="/certs/Resume(Short).pdf" target="_blank" rel="noopener noreferrer" className="text-background dark:text-background hover:text-[#B6C776] dark:hover:text-[#B2DBD9]"><h5>Resume</h5></a>
      </div>
      {navbarOpen ? <MenuOverlay /> : null}
      <div className="mobile-menu block md:hidden">
        {
            navbarOpen ? (
                <button onClick={() => setNavbarOpen(false)} className="text-background dark:text-foreground hover:text-[#B6C776] dark:hover:text-[#B2DBD9]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            ) : (
                <button onClick={() => setNavbarOpen(true)} className="text-background dark:text-background hover:text-[#B6C776] dark:hover:text-[#B2DBD9]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            )
        }
      </div>
      <div className="menu hidden md:block md:w-auto" id="navbar">
        <ul className="flex flex-col gap-4 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium mx-auto">
            <li><a href="/" className="text-background dark:text-background hover:text-[#B6C776] dark:hover:text-[#B2DBD9]">
              Home
            </a></li>
            <li><a href="/#about" className="text-foreground dark:text-background hover:text-[#B6C776] dark:hover:text-[#B2DBD9]">
              About
            </a></li>
            <li><a href="/#projects" className="text-foreground dark:text-background hover:text-[#B6C776] dark:hover:text-[#B2DBD9]">
              Projects
            </a></li>
            <li><a href="/#certificates" className="text-foreground dark:text-background hover:text-[#B6C776] dark:hover:text-[#B2DBD9]">
              Certificates
            </a></li>
            <li><a href="/#funSkills" className="text-foreground dark:text-background hover:text-[#B6C776] dark:hover:text-[#B2DBD9]">
              Fun Skills
            </a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;