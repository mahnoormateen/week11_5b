import React from 'react'
import Section2 from './Section2';
import { Button } from "@/components/ui/button";
function Section3() {
  return (
    <div className="px-10">
      <Button className="text-[20px] my-7">Add Blogs</Button>
      <div className=" grid grid-cols-4 gap-5">
        <Section2 />
        <Section2 />
        <Section2 />
        <Section2 />
        <Section2 />
      </div>
    </div>
  );
}

export default Section3