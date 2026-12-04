import React from 'react';

const MenuOverlay = () => {
    return (
        <ul>
            <li><a href="/" className="text-foreground dark:text-background hover:text-[#B6C776] dark:hover:text-[#B2DBD9]">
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
    );
};

export default MenuOverlay;