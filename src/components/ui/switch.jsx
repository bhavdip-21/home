"use  client";

import * as React from "react";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

function Switch({ className, size = "default", ...props }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      {...props}
      className={`
        
        peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent 
        transition-colors outline-none cursor-pointer
        data-[size=default]:h-[25px] data-[size=default]:w-[50px] 
        data-[size=sm]:h-[14px] data-[size=sm]:w-[24px]
        data-[checked]:bg-blue-600 data-[unchecked]:bg-gray-300
        data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50
        ${className || ""}
      `}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={`
          pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform
          group-data-[size=default]/switch:size-4 
          group-data-[size=sm]/switch:size-3
          group-data-[checked]/switch:translate-x-[30px] 
          group-data-[unchecked]/switch:translate-x-[2px]
        `}
      />
    </SwitchPrimitive.Root>
  );
}

export default Switch;
