"use client";

import React, { useMemo, useState } from "react";
import "quill/dist/quill.bubble.css";
import dynamic from "next/dynamic";
interface PreviewProps {
  value: string;
}
export default function Preview({ value }: PreviewProps) {
  const ReactQuill = useMemo(
    () => dynamic(() => import("react-quill-new"), { ssr: false }),
    [],
  );

  return (
    <div className="flex justify-start -mx-[15px]">
      <ReactQuill
        theme="bubble"
        value={value}
        modules={{ toolbar: false }}
        readOnly
      />
    </div>
  );
}
