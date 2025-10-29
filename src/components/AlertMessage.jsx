import React from "react";
import { Alert } from "antd";

/**
 * Reusable AlertMessage Component
 * 
 * Props:
 * - type: "success" | "info" | "warning" | "error"
 * - message: string
 * - description?: string
 * - showIcon?: boolean (default: true)
 * - closable?: boolean (default: false)
 * - onClose?: function
 */
const AlertMessage = ({
  type = "info",
  message,
  description,
  showIcon = true,
  closable = false,
  onClose,
}) => {
  return (
    <Alert
      type={type}
      message={message}
      description={description}
      showIcon={showIcon}
      closable={closable}
      onClose={onClose}
      className="rounded-sm shadow-sm"
    />
  );
};

export default AlertMessage;
