import React from 'react'
import { Section5 } from './Section5';
import Section6 from './Section6';

function Section2({h,p}) {
  return (
    <div>
      <div className="bg-white rounded-md py-2 px-6">
        <h1 className="text-[20px] font-bold">{h}</h1>
        <p>{p}</p>
        <div className="flex gap-2 pt-2">
          <Section5 />
          <Section6 />
        </div>
      </div>
    </div>
  );
}

export default Section2