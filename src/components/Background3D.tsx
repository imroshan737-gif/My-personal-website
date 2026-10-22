export const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Background jet video - low opacity, hardware-accelerated */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          opacity: 0.15, filter: "brightness(1.08)",
          willChange: "auto",
          transform: "translateZ(0)",
        }}
      >
        <source src="/videos/fighter-jet-bg.mp4" type="video/mp4" />
      </video>
    </div>
  );
};
