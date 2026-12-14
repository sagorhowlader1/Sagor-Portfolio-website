"use client";


import { Mail } from "lucide-react";
import {
  FaBookOpen,
  FaBrain,
  FaClock,
  FaCode,
  FaFacebook,
  FaLinkedin,
  FaUsers,
  FaWhatsapp,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiOutlineLightBulb } from "react-icons/hi";
import { PiTargetBold } from "react-icons/pi";
import Image from "next/image";

const About = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-black/80 py-12 sm:py-13 lg:py-16 select-none font-poppins text-white"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">

          {/* Image */}
          <div className="flex justify-center">
            <Image
              src="/images/black.png"
              alt="About me"
              width={400}
              height={400}
              priority
              className="h-auto w-full max-w-[320px] rounded-xl object-cover sm:max-w-[400px]"
            />
          </div>

          {/* About Content */}
          <div className="w-full">
            <div className="mb-8 text-center md:text-left">
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                About Me
              </h2>

              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base md:mx-0">
                I am a passionate and dedicated Full-Stack Web Developer with
                a strong interest in building modern, responsive and
                user-friendly web applications. I enjoy turning ideas into
                functional digital experiences through clean code, thoughtful
                design and continuous learning.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 text-sm sm:mb-7 lg:pl-2 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              
              <h3 className="flex items-center gap-2 text-[12px] font-bold text-gray-400 ">
                <HiOutlineLightBulb size={20} />
                Problem Solving
              </h3>

              <h3 className="flex items-center gap-2 text-[12px] font-bold text-gray-400 ">
                <FaBrain size={20} />
                Fast Learner
              </h3>

              <h3 className="flex items-center gap-2 text-[12px] font-bold text-gray-400 ">
                <FaCode size={20} />
                Clean Code
              </h3>

              <h3 className="flex items-center gap-2 text-[12px] font-bold text-gray-400 ">
                <FaBookOpen size={20} />
                Willingness to Learn
              </h3>

              <h3 className="flex items-center gap-2 text-[12px] font-bold text-gray-400 ">
                <FaUsers size={20} />
                Teamwork
              </h3>

              <h3 className="flex items-center gap-2 text-[12px] font-bold text-gray-400 ">
                <FaClock size={20} />
                Time Management
              </h3>
            </div>

            {/* Social Links */}
            <div className="flex flex-col items-center gap-4 md:items-center">
              <p className="text-xs uppercase tracking-[0.2em] mt-4 text-gray-500">
                Follow Me
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <a
                  href="https://www.linkedin.com/in/sagorhowlader1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full border border-white/10 bg-white/5 p-2.5 text-gray-400 transition-all duration-300 hover:border-purple-500/30 hover:bg-purple-600/20 hover:text-white"
                >
                  <FaLinkedin size={17} />
                </a>

                <a
                  href="mailto:sagorhowlader.edu@gmail.com"
                  aria-label="Email"
                  className="rounded-full border border-white/10 bg-white/5 p-2.5 text-gray-400 transition-all duration-300 hover:border-purple-500/30 hover:bg-purple-600/20 hover:text-white"
                >
                  <Mail size={17} />
                </a>

                <a
                  href="https://www.facebook.com/sagorhowlader1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="rounded-full border border-white/10 bg-white/5 p-2.5 text-gray-400 transition-all duration-300 hover:border-purple-500/30 hover:bg-purple-600/20 hover:text-white"
                >
                  <FaFacebook size={17} />
                </a>

                <a
                  href="https://leetcode.com/u/sagorhowlader1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="rounded-full border border-white/10 bg-white/5 p-2.5 text-gray-400 transition-all duration-300 hover:border-purple-500/30 hover:bg-purple-600/20 hover:text-white"
                >
                  <SiLeetcode size={17} />
                </a>

                <a
                  href="https://wa.link/sk5mhk"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="rounded-full border border-white/10 bg-white/5 p-2.5 text-gray-400 transition-all duration-300 hover:border-purple-500/30 hover:bg-purple-600/20 hover:text-white"
                >
                  <FaWhatsapp size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;