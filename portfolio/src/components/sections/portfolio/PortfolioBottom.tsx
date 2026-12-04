"use client";

import { useState } from "react";
import { Typography } from "@/components/common";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

export type CustomToolItem = {
  name: string;
  iconUrl?: string;
};

export type ProjectItem = {
  id?: string;
  link: {
    name: string;
    value: string;
  };
  title: string;
  desc: string;
  image: string;
  toolsUsed?: string[];
  customTools?: CustomToolItem[];
};

const TOOL_ICON_MAP: Record<string, string> = {
  figma: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
  figjam: "/assets/portfolio/figjam.svg",
  framer: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framer/framer-original.svg",
  webflow: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/webflow/webflow-original.svg",
  "adobe xd": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/xd/xd-original.svg",
  sketch: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sketch/sketch-original.svg",
};

const DEFAULT_TOOLS = ["Figma", "Figjam"];

function resolveProjectTools(project: ProjectItem): { name: string; iconSrc?: string }[] {
  const customMap = new Map<string, CustomToolItem>();
  for (const tool of project.customTools ?? []) {
    if (tool.name) {
      customMap.set(tool.name.toLowerCase(), tool);
    }
  }

  const presetNames =
    project.toolsUsed && project.toolsUsed.length > 0
      ? project.toolsUsed
      : customMap.size > 0
        ? []
        : DEFAULT_TOOLS;

  const resolved: { name: string; iconSrc?: string }[] = [];
  const seen = new Set<string>();

  for (const name of presetNames) {
    const key = name.toLowerCase();
    seen.add(key);
    const customOverride = customMap.get(key);
    resolved.push({
      name: customOverride?.name ?? name,
      iconSrc: customOverride?.iconUrl ?? TOOL_ICON_MAP[key],
    });
  }

  for (const [key, tool] of customMap) {
    if (!seen.has(key)) {
      resolved.push({
        name: tool.name,
        iconSrc: tool.iconUrl ?? TOOL_ICON_MAP[key],
      });
    }
  }

  return resolved;
}

const PortfolioBottom = ({ projects }: { projects: ProjectItem[] }) => {
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col gap-6.75 w-full">
      {projects.map((project: ProjectItem, index: number) => {
        const tools = resolveProjectTools(project);
        const key = project.id ?? project.title;
        const isImageLoaded = Boolean(loadedImages[key]);

        return (
          <motion.div
            key={project.id ?? project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.65,
              delay: index * 0.1,
              ease: [0.21, 0.47, 0.32, 0.98] as const,
            }}
            className="group flex bg-project-bg rounded-[5px] max-sm:px-2.5 justify-center items-center w-full py-7 border border-gray-100/80 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div
              className={`flex h-full w-94/100 gap-12.5 max-md:items-center ${
                index % 2 === 1
                  ? "flex-col-reverse md:flex-row-reverse justify-between"
                  : "flex-col md:flex-row justify-start"
              }`}
            >
              <div className="relative overflow-hidden md:w-1/2 w-full flex items-center justify-center bg-gray-100 shadow-sm">
                {!isImageLoaded && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 animate-pulse bg-gray-200"
                  />
                )}
                <Image
                  src={project.image}
                  alt={`${project.title.toLowerCase().replaceAll(" ", "-")}_icon`}
                  width={556}
                  height={384}
                  onLoad={() =>
                    setLoadedImages((prev) => ({ ...prev, [key]: true }))
                  }
                  className={`w-full h-auto object-cover transition-all duration-500 ease-out group-hover:scale-105 ${
                    isImageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  loading="eager"
                />
              </div>
              <div className="flex flex-col gap-6.25 md:max-w-104">
                <div className="flex flex-col gap-3.25">
                  <div className="flex flex-col gap-1">
                    <Link href={project.link.value}>
                      <Typography
                        variant="span"
                        className="font-semibold text-primary hover:underline"
                      >
                        {project.link.name}
                      </Typography>
                    </Link>
                    <Typography variant="h2" as="h2">
                      {project.title}
                    </Typography>
                  </div>
                  <Typography variant="span" as="span">
                    {project.desc}
                  </Typography>
                </div>
                <div className="flex flex-col gap-2.5">
                  <Typography variant="span" as="span" className="font-semibold leading-[150%]">
                    Tools used
                  </Typography>
                  <div className="w-full flex flex-wrap gap-8.75">
                    {tools.map((tool) => (
                      <motion.div
                        key={tool.name}
                        whileHover={{ scale: 1.05 }}
                        className="flex gap-1.75 items-center justify-center"
                      >
                        {tool.iconSrc && (
                          <Image
                            src={tool.iconSrc}
                            alt={`${tool.name.toLowerCase()}_icon`}
                            width={40}
                            height={40}
                            className="max-w-full h-auto"
                          />
                        )}
                        {tool.name}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default PortfolioBottom;
