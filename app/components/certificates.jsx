import React from "react";

const Certificates = () => {
  return (
    <section id= "certificates" className="certificates grid md:grid-cols-2 my-6 py-6 gap-2">
    <h4 className="text-xl text-[#bae8f7] font-bold my-2 place-self-center col-span-full">Certificates</h4>
      <p className="text-[#2b677a] place-self-center col-span-full text-sm">I have completed several certifications that demonstrate my skills and knowledge in various areas of web development and aspects of design. These certificates showcase my commitment to continuous learning and professional growth.</p>
      <p className="text-[#2b677a] place-self-center col-span-full text-sm">You can download my certificates to view them in detail. Click on the links below to access the PDF files of each certificate that's green.</p>
      <div className="flex flex-col gap-4 text-base font-medium place-self-center h-full mx-width-[800px]">
        <h5 className="text-lg text-[#bae8f7] font-bold place-self-center">Software Certificates</h5>
        <ul className="text-[#2b677a] max-w-md place-self-center">
          <li><a href="/certs/W&CCompProg_eDiploma.pdf" target="_blank" rel="noopener noreferrer" className="text-[#B6C776] hover:underline">Certificate in Web and Computer Programming</a></li>
          <li><a href="/certs/WebDev_eDiploma.pdf" target="_blank" rel="noopener noreferrer" className="text-[#B6C776] hover:underline">Certificate in Web Development</a></li>
          <li><a href="/certs/SoftDev_eDiploma.pdf" target="_blank" rel="noopener noreferrer" className="text-[#B6C776] hover:underline">Certificate in Software Development</a></li>
          <li>Utah State CTE Web Development 2 Certificate</li>
        </ul>
      </div>
      <div className="flex flex-col gap-4 text-base font-medium place-self-center h-full mx-width-[800px]">
        <h5 className="text-lg text-[#bae8f7] font-bold place-self-center">Additional Certificates</h5>
        <ul className="text-[#2b677a] max-w-md place-self-center">
          <li><a href="/certs/d1385443-4182-4965-9117-5a48ea4409d9.pdf" target="_blank" rel="noopener noreferrer" className="text-[#B6C776] hover:underline">Certificate in Social Media Simternship®</a></li>
          <li>Utah State CTE Commercial Photography Certificate</li>
          <li>Utah State CTE Digital Photography Certificate</li>
          <li>BYU-Pathway Worldwide PathwayConnect Certificate</li>
        </ul>
      </div>
    </section>
  );
};

export default Certificates;