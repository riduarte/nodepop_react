import type { ComponentProps } from "react";

interface FormFieldProps extends ComponentProps<"input"> {
  label: string;
}

const FormField = ({ label, className, ...props }: FormFieldProps) => {
  return (
    <div className="mb-4">
      <label className="form-label fw-semibold">{label}</label>
      <input
        {...props}
        autoComplete="off"
        className={`
          form-control 
          rounded-2 
          shadow-sm 
          border-1 
          px-3 py-2 
          focus-ring 
          ${className ?? ""}
        `}
        style={{
          transition: "all 0.2s ease-in-out",
        }}
      />
    </div>
  );
};

export default FormField;