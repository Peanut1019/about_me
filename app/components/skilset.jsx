import React from "react";

export function Skillset() {
  return (
<div className="grid grid-cols-2 gap-4 text-base font-medium">
          <div>
            <h4 className="text-[#547AA5]">Coding Skills</h4>
          <ul className="max-w-md leading-8 text-background dark:text-foreground">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>Node.js</li>
            <li>React</li>
            <li>C#</li>
            <li>Python</li>
            <li>MySQL</li>
            <li>Kotlin (little bit)</li>
            <li>Swift (little bit)</li>
          </ul>
          </div>
          <div>
            <h4 className="text-[#547AA5]">Soft Skills</h4>
          <ul className="max-w-md leading-8 text-background dark:text-foreground">
            <li>Communication</li>
            <li>Teamwork</li>
            <li>Problem Solving</li>
            <li>Adaptability</li>
            <li>Time Management</li>
            <li>Self-Starter</li>
            <li>Detail-Oriented</li>
          </ul>
          </div>
          </div>
          );
        }
export default Skillset;