import React from 'react'
import Section2 from '@/components/custom/Section2';
import { Section4 } from '@/components/custom/Section4';
import { names } from "@/data";
function page() {
  return (
    <div className="px-10 bg-gradient-to-r from-[#FFEE8B] to-[#FFB871] min-h-screen">
      <Section4 />
      <div className=" grid grid-cols-4 gap-5">
        {names.map((i) => {
          return (
            <Section2
              key={i.id}
              h={i.h1}
              p={i.p}
            />
          );
        })}
        {/* <Section2 />
        <Section2 />
        <Section2 />
        <Section2 />
        <Section2 /> */}
      </div>
    </div>
  );
}

export default page