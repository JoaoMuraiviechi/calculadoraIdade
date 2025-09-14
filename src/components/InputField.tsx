// src/components/InputField.tsx
import React from "react";

interface InputFieldProps {
  label: string;
  name: string;
  register: any;
  errors: any;
  type?: string;
  placeholder?: string;
  min?: number;
  max?: number;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  register,
  errors,
  type = "text",
  placeholder,
  min,
  max,
}) => (
  <div className="flex flex-col mb-4">
    <label className="block mb-1 font-semibold" htmlFor={name}>
      {label}
    </label>
    <input
      id={name}
      type={type}
      placeholder={placeholder}
      min={min}
      max={max}
      {...register(name, { valueAsNumber: type === "number" })}
      className="w-full p-2 rounded bg-gray-700 text-white"
    />
    {errors[name] && (
      <span className="text-red-400 text-xs">{errors[name].message}</span>
    )}
  </div>
);

export default InputField;
