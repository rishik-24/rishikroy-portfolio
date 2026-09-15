import { Github } from "lucide-react";
import { Doto as DotoFont } from "next/font/google";
import Image from "next/image";
import { Button } from "../shadcnui/button";
import { Card, CardContent } from "../shadcnui/card";

const dotoFont = DotoFont({
  weight: ["400", "600"],
});

const projectInfo = [
  {
    id: 1,
    pic: "/project-1.png",
    title: "Twitter (X) Clone – React Native",
    description:
      "A fully responsive Twitter (X) clone built with React Native, focusing on modern UI/UX, reusable components, and scalable app architecture. Implements core social features like feeds, interactions, and navigation while following real-world mobile development best practices.",
    githubLink: "https://github.com/rishik-24/Twitter-Clone-App-React-Native-",
  },
  {
    id: 2,
    pic: "/project-5.png",
    title: "Staff Management website - Next.js",
    description:
      "A modern and scalable Next.js application for managing staff information, schedules, and performance metrics. Features a clean UI, responsive design, and seamless integration with backend services.",
    githubLink: "https://vetansutra.com/",
  },
  {
    id: 3,
    pic: "/project-3.png",
    title: "A Real Estate Marketting Website – Sristi Aadhira Developers",
    description:
      "A responsive real estate marketing website built with Next.js, showcasing properties, amenities, and company information. Features a modern design, smooth navigation, and optimized performance for an engaging user experience.",
    githubLink: "",
  },
  {
    id: 4,
    pic: "/project-4.png",
    title: "A Food ordering app – Hatari",
    description:
      "A responsive food ordering app built with React Native and Expo, showcasing a variety of dishes, seamless ordering process, and optimized performance for an engaging user experience. For Android and iOS platforms, with a focus on modern UI/UX and smooth navigation.",
    githubLink: "https://github.com/rishik-24/hatari-rebuild",
  },
];

const MyProjects = () => {
  return (
    <>
      <div className="mt-2 flex flex-col gap-6 pb-6">
        <div className={`${dotoFont.className} text-3xl font-bold text-white`}>
          Projects
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2">
          {projectInfo.map((project) => (
            <Card
              key={project.id}
              className="bg-gray-900">
              <CardContent className="flex flex-col gap-4">
                <div className="aspect-video w-full overflow-hidden rounded-2xl">
                  <Image
                    src={project.pic}
                    alt={project.title}
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex items-center justify-between px-2">
                  <div className="text-xl font-bold">{project.title}</div>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer">
                    <Button
                      className="cursor-pointer"
                      variant={"ghost"}
                      size={"icon"}>
                      <Github />
                    </Button>
                  </a>
                </div>

                <div className="text-sm text-gray-400">
                  {project.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
};

export default MyProjects;
