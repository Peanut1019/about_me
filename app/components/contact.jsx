import React, {useState} from "react";
import Image from "next/image";

const EmailSection = () => {
    return (
    <section className="socials flex flex-col gap-4 text-base font-medium place-self-center h-full mx-width-[800px] py-6">
      <div className="flex flex-col gap-4 text-base font-medium place-self-center h-full mx-width-[800px]">
        <h5 className="text-xl text-[#bae8f7] font-bold my-2 place-self-center">Can't wait to hear from you!</h5>
        <p className="text-[#2b677a] mb-4 max-w-md place-self-center text-center">I am excited to connect with you and learn more about your work. I am always interested in new opportunities and collaborations. Please don't hesitate to reach out!</p>
        <div className="flex flex-col gap-5 text-base font-medium sm:flex-row place-self-center">
          <a
            className="flex h-16 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B6C776] to-[#afbf9f] px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://github.com/Peanut1019"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="h-[14px] w-4"
              src="/Github.svg"
              alt="Github logo"
              width={16}
              height={14}
            />
            Github
          </a>
          <a
            className="flex h-16 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#afbf9f] to-[#B6C776] px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://www.linkedin.com/in/jessicanelsonnelson5"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default EmailSection;