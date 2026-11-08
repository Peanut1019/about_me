import React from "react";

const TabButton = ({ active, selectTab, children }) => {
  
  const buttonClass = active
  ? ` hover:text-[#547AA5] border-b border-[#547AA5]`
  : `hover:text-[#547AA5]`;

    return (
      <button onClick={selectTab}>
        <p className={`mr-3 font-semibold ${buttonClass}`}>
          {children}
        </p>
      </button>
  
  );
};

export default TabButton;