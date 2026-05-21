import { Formik, FormikHelpers, FormikProps } from "formik"
import { type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import FormInputField from "./formFiled"

export interface FormInputFieldProps<T> {
  name: keyof T & string
  input?: (
    field: {
      name: string
      value: unknown
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
      onBlur: (e: React.FocusEvent<HTMLInputElement>) => void
    },
    meta: {
      touched: boolean
      error?: string
    },
    form: {
      setFieldValue: (field: string, value: unknown) => void
    }
  ) => ReactNode

  label?: string
  placeholder?: string
  className?: string
  type?:
    | "text"
    | "number"
    | "select"
    | "textarea"
    | "file"
    | "date"
    | "checkbox"
    | "password"
    | "email"
  disabled?: boolean
  options?: { label: string; value: string }[]
  fileAcceptTypes?: "image" | "document" | "all"
  multiple?: boolean
  maxFileLength?: number
  subText?: string
  defaultValue?: string
}

interface FormHandlerProps<T> {
  initialValues: T
  validationSchema?: unknown
  onSubmit: (values: T, helpers: FormikHelpers<T>) => void | Promise<void>
  formFields?: FormInputFieldProps<T>[]
  title?: string
  primaryActionLabel?: string
  onClose?: () => void
  showCancelButton?: boolean
  apiError?: unknown
  isSubmitting?: boolean
  submittingLabel?: string
}

export function FormHandler<T extends Record<string, unknown>>({
  initialValues,
  validationSchema,
  onSubmit,
  formFields,
  primaryActionLabel = "Submit",
  showCancelButton = false,
  title,
  onClose,
  isSubmitting = false,
  submittingLabel = "Submitting...",
}: FormHandlerProps<T>) {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {(form: FormikProps<T>) => (
        <form onSubmit={form.handleSubmit}>
          <div className="flex w-full flex-1 flex-col gap-5 overflow-y-auto">
            {title != null && (
              <p className="text-[15px] font-semibold">{title}</p>
            )}

            {formFields?.map((field) => (
              <FormInputField key={field.name} {...field} />
            ))}
          </div>

          <div className="flex w-full shrink-0 items-center justify-center gap-12">
            {showCancelButton && (
              <Button
                type="button"
                variant="ghost"
                className="h-12.5 w-full rounded text-[14.29px] font-semibold"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="mt-8 h-12.5 w-full rounded text-[14.29px] font-semibold"
            >
              {isSubmitting ? submittingLabel : primaryActionLabel}
            </Button>
          </div>
        </form>
      )}
    </Formik>
  )
}
