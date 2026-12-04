import React from 'react';
import Link from "next/link";

const ProjectCard = ({imgUrl, title, description, link, eyeLink}) => {
    return ( 
        
  <div className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center h-[500px]">
      <div style={{ background: `url(${imgUrl})` }} className="max-w-md leading-8 col-span-full md:col-span-1 place-self-center bg-cover bg-center h-[200px] w-[500px] rounded-t-xl group">
              <div className="overlay flex items-center justify-center h-[200px] bg-black opacity-50 rounded-t-xl hidden group-hover:flex group-hover:bg-opacity-90 transition-all duration-500">
                <Link href={eyeLink} target="_blank" rel="noopener noreferrer" className="text-white h-10 w-10s mr-2 cursor-pointer hover:text-[#547AA5]">
                    👁️
                </Link>
                  <Link href={link} target="_blank" rel="noopener noreferrer" className="text-white h-10 w-10 cursor-pointer hover:text-[#547AA5]">
                      🔗
                  </Link>
              </div>
          </div>
          <div className="max-w-md background-color: #f0f0f0;leading-8 col-span-full md:col-span-1 place-self-center rounded-b-xl">
                  <h3>{title}</h3>
                  <p>{description}</p>
              </div>
        </div>
    );
};

export default ProjectCard;