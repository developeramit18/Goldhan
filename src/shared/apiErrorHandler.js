// 5️⃣ Handle API errors (returns error object or message)
export const parseApiError = (error, errorStatus, errorLoc, requiredFields = []) => {
  if (!error.response) return { type: "toast", message: error.message || "Network error" };

  const { status, data } = error.response;
  if (status === errorStatus && data[errorLoc]) {
    const errorData = data[errorLoc];
    const extraFields = Object.keys(errorData).filter(
      (key) => !requiredFields.includes(key)
    );

    if (extraFields.length === 0) {
      return { type: "setErrors", errors: errorData, message:error.response.data.message };
    } else {
      return { type: "toast", message: extraFields.map((key) => errorData[key]).join("\n") };
    }
  }
  return { type: "toast", message: data?.message || "Something went wrong" };
};
