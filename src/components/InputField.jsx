import Mandatory from "./Mandatory";

export default function InputField({
  label,
  name,
  type = "text",
  placeholder = "",
  value = "",
  defaultValue,
  required = false,
  readOnly = false,
  onChange,
  error,
  className = "",
  labelClassName = "",
  inputClassName = "",
  maxValue = "",
  minValue = "",
  maxLength = "",
  disabled = false,
  step = "",
  children = [],
}) {
  return (
    <div className={`flex flex-col w-full ${className}`}>
      {/* Label (optional) */}
      {label && (
        <label htmlFor={name} className={`text-sm ${labelClassName}`}>
          {label} {required && <Mandatory />}
        </label>
      )}

      {/* Input */}
      {type === "select" ? (
        <select
          id={name}
          name={name}
          value={value || ""}
          defaultValue={defaultValue}
          required={required}
          readOnly={readOnly}
          onChange={onChange}
          disabled={disabled}
          onWheel={(e) => e.target.blur()}
          className={`text-sm w-full border border-gray-200 p-2 rounded-sm dark:disabled:bg-gray-200 dark:bg-white dark:placeholder:text-gray-400 ${inputClassName}`}
        >
          {children.map((child) => (
            <option key={child.value} value={child.value}>
              {child.label}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          value={value || ""}
          defaultValue={defaultValue}
          required={required}
          readOnly={readOnly}
          onChange={onChange}
          rows={3}
          disabled={disabled}
          className={`text-sm w-full border border-gray-200 p-2 rounded-sm resize-none dark:disabled:bg-gray-200 dark:bg-white dark:placeholder:text-gray-400 ${inputClassName}`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value || ""}
          defaultValue={defaultValue}
          required={required}
          readOnly={readOnly}
          onChange={onChange}
          max={maxValue}
          min={minValue}
          step={step}
          maxLength={maxLength}
          disabled={disabled}
          onWheel={(e) => e.target.blur()}
          className={`text-sm w-full border border-gray-200 p-2 rounded-sm dark:disabled:bg-gray-200 dark:bg-white dark:placeholder:text-gray-400 ${inputClassName}`}
        />
      )}

      {/* Error (optional) */}
      {error && <p className="text-red-500 text-[10px] mt-1">{error}</p>}
    </div>
  );
}
