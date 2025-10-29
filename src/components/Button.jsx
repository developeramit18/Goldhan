import React, { useState } from "react";
import CircleLoader from "./CirlcleLoader";

export default function Button({
  type = "submit",
  disable = false,
  loading = false,
  bgColor = "#2563EB",   
  hoverColor = "#1D4ED8", 
  textColor = "#FFFFFF",
  title = "Submit",
  onClickHandler = null,
  btnClassName="",
  padding='8px',
  borderRadius="6px",
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClickHandler}
      type={type}
      disabled={disable || loading}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`w-full ${btnClassName}`}
      style={{
        backgroundColor: isHovered ? hoverColor : bgColor,
        color: textColor,
        transition: "all 0.3s ease",
        padding: padding,
        borderRadius: borderRadius,
        cursor: loading ? "default" : "pointer",
      }}
    >
      {loading ? <CircleLoader width="24" height="24" color="white" /> : title}
    </button>
  );
}
