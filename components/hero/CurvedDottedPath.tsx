import React from "react";

const CurvedDottedPath: React.FC = () => {
  return (
    <div className="w-full  bg-white flex justify-center pointer-events-none">
      <video
        src="/videos/arrow.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-auto max-w-[400px] "
      />
    </div>
  );
};

export default CurvedDottedPath;
