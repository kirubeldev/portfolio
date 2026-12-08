import React from "react";

const experiences = [
  {
    company: "Kifiya Financial Technology PLC",
    location: "Addis Ababa, Ethiopia · On-site",
    title: "Senior Frontend Engineer",
    period: "Aug 2026 – Present · 5 mos",
    description: [
      "Promoted to Senior Frontend Engineer after contributing to production FinTech applications as a Front-End Engineer.",
      "Build front-end features for financial platforms covering customer onboarding, KYC and identity verification, loan referral, loan collection, and management systems, using React.js, Next.js, and Tailwind CSS.",
      "Contribute to Python and FastAPI backend development, including API endpoints for financial systems, alongside the backend team.",
      "Integrate front-end applications with backend REST APIs and work with backend engineers on data flows for financial systems.",
      "Collaborate with cross-functional teams to deliver performant, secure features for banking and financial-institution clients.",
    ],
  },
  {
    company: "Kifiya Financial Technology PLC",
    location: "Addis Ababa, Ethiopia · On-site",
    title: "Frontend Engineer / Transitioning to Backend Developer",
    period: "Sep 2025 – Jul 2026 · 11 mos",
    description: [
      "Working as a Front-End Engineer while actively transitioning to a Backend Developer role using FastAPI.",
      "Collaborating with cross-functional teams to build and integrate backend services for FinTech applications, focusing on performance, scalability, and security.",
      "Developing new API endpoints and working closely with backend engineers to enhance existing financial systems.",
      "Gaining hands-on experience in Python, FastAPI, and backend architecture within a high-paced financial technology environment.",
    ],
  },
  {
    company: "iCog Labs",
    location: "Addis Ababa, Ethiopia",
    title: "Front-End Developer",
    period: "Feb 2025 – Sep 2025",
    description: [
      "Built responsive, high-performance web applications with React.js, Next.js, and Tailwind CSS.",
      "Developed the front end of Leyu, an AI dataset platform for Ethiopian AI datasets.",
      "Worked with cross-functional teams to deliver scalable solutions with a focus on performance optimization and UI/UX.",
      "Mentored front-end interns through hands-on project guidance and applied best coding practices.",
    ],
  },
  {
    company: "GoDigital",
    location: "Addis Ababa, Ethiopia · On-site",
    title: "Frontend / Backend Developer",
    period: "Aug 2024 – Jan 2025",
    description: [
      "Built user-centric web applications using Next.js and React.js, including server-side rendering and SEO optimization.",
      "Integrated APIs and developed interactive, responsive interfaces.",
      "Gained full-stack development experience with the MERN stack (MongoDB, Express.js, React.js, Node.js).",
      "Assisted in developing an ERP system with API integration.",
    ],
  },
  {
    company: "Go Digital Technology",
    location: "Ethiopia · On-site",
    title: "Frontend / Backend Developer",
    period: "Aug 2024 – Dec 2024",
    description: [
      "Worked on frontend and backend web development using Next.js and React.js.",
      "Contributed to developing web application features and integrating backend APIs.",
    ],
  },
  {
    company: "Purpose Black",
    location: "Addis Ababa, Ethiopia",
    title: "Front-End Developer",
    period: "Mar 2024 – Aug 2024",
    description: [
      "Turned wireframes into responsive, high-performance interfaces using Next.js and React.js.",
      "Integrated APIs and collaborated with backend teams to streamline development.",
    ],
  },

];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Work Experience</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A track record of delivering high-quality software solutions across various industries, from FinTech to AI labs.
          </p>
        </div>

        <div className="relative border-l border-gray-200 dark:border-gray-800 ml-4 md:ml-12 pl-8 md:pl-16 space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              {/* Timeline Dot */}
              <div className="absolute -left-[45px] md:-left-[77px] mt-1.5 w-6 h-6 rounded-full bg-blue-600 border-4 border-white dark:border-gray-950 shadow-sm" />
              
              <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{exp.company}</h3>
                  <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">{exp.title}</p>
                </div>
                <div className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                  {exp.period}
                </div>
              </div>
              
              <p className="text-sm text-gray-500 dark:text-gray-500 mb-4 font-medium italic">
                {exp.location}
              </p>
              
              <ul className="space-y-3 list-disc list-inside text-gray-700 dark:text-gray-300">
                {exp.description.map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    <span className="relative -left-2">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
