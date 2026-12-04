import React from "react";

const ProjectTag = ({name, onClick, isSelected}) => {
    const buttonStyle = isSelected ? "bg-[#3B5A7A]" : "bg-[#547AA5]";
    return <button className={`${buttonStyle} text-white px-4 py-2 rounded-md place-self-center hover:bg-[#3B5A7A] transition-all duration-300`}
    onClick={() => onClick(name)}>
        {name}
      </button>;
};

export default ProjectTag;