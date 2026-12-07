
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Overseas\nImporters",
    description: "Bulk rice supply for global markets",
    x: 1,
    y: 85,
  },
  {
    number: "02",
    title: "Distributors",
    description: "Consistent supply for local networks",
    x: 16.5,
    y: 77,
  },
  {
    number: "03",
    title: "Retail chains",
    description: "Consumer-ready products for retail success",
    x: 29.5,
    y: 68.5,
  },
  {
    number: "04",
    title: "Supermarkets",
    description: "Retail packaging and reliable deliveries",
    x: 42,
    y: 58,
  },
  {
    number: "05",
    title: "Private Label",
    description: "Quality rice offerings under your brand",
    x: 55,
    y: 49.5,
  },
];

export default function WhoWeServeReference() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const visibility = isVisible
    ? "translate-y-0 opacity-100"
    : "translate-y-4 opacity-0";

  // Generate the staircase using the same coordinates
  // used for the content and markers.

  const staircasePath = steps.reduce(
    (path, step, index) => {
      const x = step.x * 10;
      const y = step.y * 10;

      if (index === 0) {
        return `M ${x} ${y}`;
      }

      const previous = steps[index - 1];
      const previousY = previous.y * 10;

      const cornerX = x - 18;
      const radiusX = 12;
      const radiusY = 20;

      return (
        path +
        ` H ${cornerX - radiusX}` +
        ` Q ${cornerX} ${previousY} ${cornerX} ${previousY - radiusY}` +
        ` V ${y + radiusY}` +
        ` Q ${cornerX} ${y} ${cornerX + radiusX} ${y}` +
        ` H ${x}`
      );
    },
    ""
  ) + " H 665";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="who-we-serve-heading"
      className="
        relative isolate w-full overflow-hidden
        bg-[#f8f6ef] text-black
        h-[clamp(640px,44.1vw,900px)]
        max-[1199px]:h-auto
        max-[1199px]:py-[50px]
        max-[560px]:py-[36px]
      "
    >
      {/* Existing Background Image */}

      <Image
        src="/bkn/who-we-serve-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="
          absolute inset-0 -z-20
          object-cover object-right
        "
      />

      {/* Responsive Background Overlay */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10
          hidden max-[1199px]:block
        "
        style={{
          background:
            "linear-gradient(90deg, rgba(248,246,239,.98) 0%, rgba(248,246,239,.94) 48%, rgba(248,246,239,.70) 100%)",
        }}
      />

      {/* Main Container */}

      <div
        className="
          section-wid relative h-full
          max-[1199px]:h-auto
        "
      >
        {/* Section Heading */}

        <div
          className="
            absolute left-0 top-[11.7%]
            flex w-[52%] flex-col
            gap-[clamp(16px,1.3vw,24px)]
            max-[1199px]:static
            max-[1199px]:w-full
          "
        >
          <p className="section-label m-0">
            Who We Serve
          </p>

          <h2
            id="who-we-serve-heading"
            className="section-ti m-0"
          >
            Partnering for a Stronger

            <span className="text-green block">
              Global Food Supply.
            </span>
          </h2>

          <p
            className="
              m-0 w-[82%] max-w-[550px]
              text-[clamp(16px,1.12vw,22px)]
              leading-[1.45] text-[#171717]
              max-[1199px]:w-full
              max-[1199px]:max-w-[650px]
              max-[1199px]:text-[18px]
              max-[560px]:text-[16px]
            "
          >
            We work with a wide range of international
            businesses, offering reliable supply,
            consistent quality and flexible solutions.
          </p>
        </div>

        {/* Desktop Staircase Line */}

        <svg
          aria-hidden="true"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          className={`
            pointer-events-none absolute inset-0
            h-full w-full overflow-visible
            transition-opacity duration-1000 ease-out
            motion-reduce:transition-none
            max-[1199px]:hidden
            ${
              isVisible
                ? "opacity-100"
                : "opacity-0 motion-reduce:opacity-100"
            }
          `}
        >
          <path
            d={staircasePath}
            fill="none"
            stroke="#78ad19"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Desktop Timeline */}

        <ol
          className="
            absolute inset-0 m-0 list-none p-0
            max-[1199px]:hidden
          "
        >
          {steps.map((step, index) => (
            <li
              key={step.number}
              className="absolute"
              style={{
                left: `${step.x}%`,
                top: `${step.y}%`,
              }}
            >
              {/* Number and Heading */}

              <div
                className={`
                  absolute bottom-[34px] left-[-10px]
                  flex flex-col items-start
                  w-[clamp(125px,11vw,210px)]
                  transition-all duration-700 ease-out
                  motion-reduce:transition-none
                  motion-reduce:transform-none
                  motion-reduce:opacity-100
                  ${visibility}
                `}
                style={{
                  transitionDelay: `${index * 110}ms`,
                }}
              >
                <span
                  className="
                    block font-bold leading-none
                    text-[#4c7702]
                    text-[clamp(38px,2.8vw,56px)]
                  "
                >
                  {step.number}
                </span>

                <h3
                  className="
                    mt-[6px] whitespace-pre-line
                    font-medium leading-[1.25]
                    text-[#111]
                    text-[clamp(14px,1vw,19px)]
                  "
                >
                  {step.title}
                </h3>
              </div>

              {/* Staircase Marker */}

              <span
                aria-hidden="true"
                className={`
                  absolute left-0 top-0
                  flex size-[clamp(22px,1.65vw,30px)]
                  -translate-x-1/2 -translate-y-1/2
                  items-center justify-center
                  rounded-full border-[2px]
                  border-[#d4e4b7] bg-white
                  transition-opacity duration-700
                  motion-reduce:opacity-100
                  motion-reduce:transition-none
                  ${isVisible ? "opacity-100" : "opacity-0"}
                `}
                style={{
                  transitionDelay: `${index * 110}ms`,
                }}
              >
                <span
                  className="
                    size-[clamp(9px,.7vw,13px)]
                    rounded-full bg-[#6ba70c]
                  "
                />
              </span>

              {/* Step Description */}

              <p
                className={`
                  absolute left-[-10px] top-[28px]
                  m-0 w-[clamp(125px,10.4vw,196px)]
                  text-[clamp(14px,1vw,19px)]
                  leading-[1.4] text-[#333]
                  transition-all duration-700 ease-out
                  motion-reduce:transition-none
                  motion-reduce:transform-none
                  motion-reduce:opacity-100
                  ${visibility}
                `}
                style={{
                  transitionDelay: `${index * 110}ms`,
                }}
              >
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Tablet and Mobile Timeline */}

        <div
          className="
            relative mt-10 hidden
            max-[1199px]:block
            max-[560px]:mt-8
          "
        >
          <ol
            className="
              relative m-0 list-none p-0
              flex flex-col gap-7
              max-[560px]:gap-6
            "
          >
            {steps.map((step, index) => (
              <li
                key={step.number}
                className="relative pl-[62px] max-[560px]:pl-[54px]"
              >
                {/* Vertical Connector */}

                {index !== steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="
                      absolute left-[21px] top-[22px]
                      bottom-[-50px] w-[1.5px]
                      bg-[#78ad19]
                      max-[560px]:left-[19px]
                      max-[560px]:top-[20px]
                      max-[560px]:bottom-[-44px]
                    "
                  />
                )}

                <div
                  className={`
                    transition-all duration-700 ease-out
                    motion-reduce:transition-none
                    motion-reduce:transform-none
                    motion-reduce:opacity-100
                    ${visibility}
                  `}
                  style={{
                    transitionDelay: `${index * 110}ms`,
                  }}
                >
                  <h3
                    className="
                      m-0 whitespace-normal
                      text-[19px] font-medium
                      leading-[1.3] text-[#111]
                      max-[560px]:text-[17px]
                    "
                  >
                    {step.title.replace("\n", " ")}
                  </h3>

                  <p
                    className="
                      m-0 mt-2 max-w-[500px]
                      text-[17px] leading-[1.5]
                      text-[#333]
                      max-[560px]:text-[15px]
                    "
                  >
                    {step.description}
                  </p>
                </div>

                {/* Number Marker */}

                <span
                  className="
                    absolute left-0 top-0
                    grid size-[44px] place-items-center
                    rounded-full border-2
                    border-[#d4e4b7] bg-white
                    text-[16px] font-bold text-[#4c7702]
                    max-[560px]:size-10
                    max-[560px]:text-[14px]
                  "
                >
                  {step.number}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
