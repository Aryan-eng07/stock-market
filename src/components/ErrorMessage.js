import React from "react";

export default function ErrorMessage({ message }) {
  return (
    <div className="text-center text-red-400 font-semibold my-4">
      ⚠️ {message}
    </div>
  );
}
