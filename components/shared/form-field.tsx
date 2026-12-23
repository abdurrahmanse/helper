import * as React from "react";
import { AlertCircle } from "lucide-react";
import { Label } from "@/components/ui/label";

interface FormFieldProps {
  id?: string;
  label: string;
  icon?: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}

export function FormField({
  id,
  label,
  icon,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="inline-flex items-center gap-1.5">
        {icon}
        <span>{label}</span>
      </Label>
      {children}
      {error && (
        <p className="inline-flex items-center gap-1 text-xs text-destructive">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
