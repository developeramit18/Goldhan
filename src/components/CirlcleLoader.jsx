const CircleLoader = ({ width = 12, height = 12, color = "#ef4444" }) => {
  return (
    <div className="flex items-center justify-center flex-1 h-full">
      <div
        style={{
          width: `${width}px`,
          height: `${height}px`,
          borderTopColor: color,
        }}
        className="border-4 border-gray-300 rounded-full animate-spin"
      ></div>
    </div>
  );
};

export default CircleLoader
