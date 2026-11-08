import React from "react";

const Footer = () => {
  return (
    <footer className="footer bottom-0 left-0 right-0 z-10 bg-[#8c995a] text-[#071013] text-sm flex w-full items-center justify-between py-3 px-6 sm:px-8">
      <div className="container mx-full text-center">
        <p>&copy; {new Date().getFullYear()} Jessica Nelson. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;