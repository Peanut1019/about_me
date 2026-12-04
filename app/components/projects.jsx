"use client";
import React, {useState} from "react";
import Link from "next/link";
import ProjectCard from "./projectCard";
import ProjectTag from "./projectTag";

const Projects = () => {
  const project = [
    { title: "Handcrafted Haven", 
      link: "https://github.com/giuseppebrandi-byui/handcrafted-haven",
      eyeLink: "https://handcrafted-haven-six-omega.vercel.app/",
     image: "/handcrafted.png",
     tag: ["All", "Web"],
     description: "This is an e-commerce website for a small business that sells handmade crafts. I worked as part of an international team to develop the site and implement the necessary features."
     },
    { title: "Mom's Favorite Recipes", 
      link: "https://github.com/Peanut1019/momsfav",
      eyeLink: "/",
     image: "/momsfav.png",
     tag: ["All", "Web"],
     description: "A collection of recipies that is meant to be added to by users. Original recipies are from my grandmother and others. Recipes are organized by category and include instructions and serving sizes."
     },
    { title: "Task Manager", 
      link: "https://github.com/Peanut1019/kotlinmodule",
      eyeLink: "/",
     image: "/TaskerPro.png",
      tag: ["All", "Mobile"],
     description: "In order to learn Kotlin, I built a simple task manager application that allows users to create, edit, and delete tasks."
     },
     { title: "Recordio", 
      link: "https://github.com/Peanut1019/Recordio",
      eyeLink: "/",
     image: "/recordio.png",
     tag: ["All", "Mobile"],
     description: "In order to become accustomed to using Swift, I created a project with a few views, some local data handling, and implemented a few package dependancies. The app is a simple audio recording app that allows you to record multiple tracks at once and save them to your device. It also allows you to play back the recordings and delete them if you want."
     },
     { title: "Mellow Yeller", 
      link: "https://github.com/Peanut1019/project330",
      eyeLink: "/",
     image: "/Mellow.png",
     tag: ["All", "Web"],
     description: "An app that allows users to read, write, and destroy their thoughts. It also offers affirmations and a mood tracker to help users manage their mental health."
     },
     { title: "Scoots", 
      link: "https://github.com/Peanut1019/wdd230/tree/main/project",
      eyeLink: "/",
     image: "/scoots-logo.webp",
     tag: ["All", "Web"],
     description: "A vehicle rental website that allows users to browse and rent vehicles. It also includes contact information and maps of the locations of the vehicles and expiriences."
     },
     { title: "Profile Creater", 
      link: "https://github.com/Peanut1019/cse310module1",
      eyeLink: "/",
     image: "/profile.png",
     tag: ["All", "Other"],
     description: "This project allowed me to learn how to use Cloud Firestore and Python to better understand how to use cloud databases. The code allows the user to create a new profile, update the name of a profile, and delete an exgisting profile. One just modifies the values to what they want and run the code."
     }
  ];

const [tag, setTag] = useState("All");
const handleTagChange = (newTag) => {
  setTag(newTag);
};
const filteredProjects = project.filter(p => p.tag.includes(tag));

  return (
    <section id="projects" className="place-self-center mx-width-[800px]">
      <h2 className="text-2xl font-bold text-center col-span-full">My Projects</h2>
      <div className="col-span-full flex flex-wrap justify-center gap-4 mb-4">
      <ProjectTag name="All" onClick={handleTagChange} isSelected={tag === "All"} />
      <ProjectTag name="Web" onClick={handleTagChange} isSelected={tag === "Web"} />
      <ProjectTag name="Mobile" onClick={handleTagChange} isSelected={tag === "Mobile"} />
      <ProjectTag name="Other" onClick={handleTagChange} isSelected={tag === "Other"} />
      </div>
      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2 ">
        {filteredProjects.map(p => (
          <ProjectCard key={p.title} imgUrl={p.image} title={p.title} description={p.description} link={p.link} eyeLink={p.eyeLink}/>
        ))}
        </div>
    </section>
  );
}

export default Projects;