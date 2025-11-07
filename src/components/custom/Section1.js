import React from 'react'
import { Button } from "@/components/ui/button";
import Link from 'next/link';
function Section1() {
  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-center">Explore Our Blogs</h1>
      <Link href="/Blog" className="text-lg text-gray-700 underline">
        <Button className="text-[20px]">Explore</Button>
      </Link>
    </div>
  );
}

export default Section1;