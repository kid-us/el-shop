"use client"

import { useState } from "react"
import { Field, ErrorMessage } from "formik"
import { Eye, EyeOff } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { FormInputFieldProps } from "./formHandler"
import { Textarea } from "@/components/ui/textarea"

const FormInputField = <T extends Record<string, unknown>>({
  name,
  input,
  label,
  placeholder,
  className,
  type = "text",
  disabled = false,
  options,
  subText,
}: FormInputFieldProps<T>) => {
  const inputId = `${name}-input`

  const [showPassword, setShowPassword] = useState(false)

  return (
    <Field name={name}>
      {({
        field,
        meta,
        form,
      }: {
        field: {
          name: string
          value: unknown
          onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
          onBlur: (e: React.FocusEvent<HTMLInputElement>) => void
        }
        meta: {
          touched: boolean
          error?: string
        }
        form: {
          setFieldValue: (field: string, value: unknown) => void
        }
      }) => {
        const error = meta.touched && meta.error

        return (
          <div className="gap-1">
            {label != null && (
              <Label
                className="mb-2 text-sm font-normal text-[#121A2C]"
                htmlFor={inputId}
              >
                {label}
              </Label>
            )}

            {subText != null && (
              <p className="mb-4 text-xs font-normal text-[#969696]">
                {subText}
              </p>
            )}

            {input ? (
              input(field, meta, form)
            ) : type === "textarea" ? (
              <Textarea
                id={inputId}
                name={field.name}
                value={typeof field.value === "string" ? field.value : ""}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  form.setFieldValue(name, e.target.value)
                }
                onBlur={() => form.setFieldValue(name, field.value)}
                className={cn(className, error && "border-destructive")}
                placeholder={placeholder}
                disabled={disabled}
              />
            ) : type === "select" && options ? (
              <Select
                value={typeof field.value === "string" ? field.value : ""}
                onValueChange={(value) => form.setFieldValue(name, value)}
                disabled={disabled}
              >
                <SelectTrigger
                  id={inputId}
                  className={cn(
                    className,
                    "h-10! w-full rounded text-[16px] focus:ring-0",
                    error && "border-destructive"
                  )}
                >
                  <SelectValue
                    placeholder={placeholder ?? "Select an option"}
                  />
                </SelectTrigger>

                <SelectContent className="space-y-2 border-[#5775FB]">
                  {options.map((opt: { label: string; value: string }) => (
                    <SelectItem
                      key={opt.value}
                      value={opt.value}
                      className="flex h-11.25 cursor-pointer items-center gap-2 text-sm text-[#131313]"
                    >
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <div className="relative">
                <Input
                  id={inputId}
                  name={field.name}
                  type={
                    type === "password"
                      ? showPassword
                        ? "text"
                        : "password"
                      : type
                  }
                  value={
                    typeof field.value === "string" ||
                    typeof field.value === "number"
                      ? field.value
                      : ""
                  }
                  onBlur={field.onBlur}
                  placeholder={placeholder}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    if (type === "number") {
                      const value = e.target.value
                      form.setFieldValue(name, value ? Number(value) : "")
                    } else {
                      form.setFieldValue(name, e.target.value)
                    }
                  }}
                  className={cn(
                    className,
                    type === "password" && "pr-10",
                    disabled && "bg-[#F3F4F8]",
                    error && "border-destructive"
                  )}
                  disabled={disabled}
                />

                {type === "password" && (
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                )}
              </div>
            )}

            <ErrorMessage
              name={name}
              component="p"
              className="mt-1 text-xs! text-destructive"
            />
          </div>
        )
      }}
    </Field>
  )
}

export default FormInputField
