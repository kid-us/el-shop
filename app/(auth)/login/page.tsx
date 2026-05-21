"use client"

import { FormHandler } from "@/components/form/formHandler"
import { ShoppingBag } from "lucide-react"
import Link from "next/link"
import * as Yup from "yup"

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
})

type FormValues = {
  email: string
  password: string
}

const LoginPage = () => {
  const initialValues: FormValues = {
    email: "",
    password: "",
  }

  // On Login
  const handleSubmit = async (values: FormValues) => {
    console.log(values)
  }

  return (
    <div className="flex h-dvh flex-col items-center justify-center px-4 sm:px-6">
      <div className="mx-auto w-full max-w-xs">
        {/* Logo */}
        <Link
          href="/"
          className="absolute top-4 left-4 flex items-center gap-3"
        >
          <div className="grid h-10 w-11 place-items-center rounded bg-primary text-primary-foreground">
            <ShoppingBag className="size-5" />
          </div>
          <p className="text-lg font-semibold">EL Shop</p>
        </Link>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center">
          <h1 className="mb-1 text-2xl font-bold tracking-tight">
            Login to your account
          </h1>
          <p className="mb-7 text-xs text-muted-foreground">
            Continue tracking your dashboard.
          </p>
        </div>

        <FormHandler<FormValues>
          initialValues={initialValues}
          validationSchema={validationSchema}
          primaryActionLabel="Login"
          onSubmit={handleSubmit}
          formFields={[
            {
              name: "email",
              label: "Email",
              type: "text",
              placeholder: "Enter your email",
            },
            {
              name: "password",
              label: "Password",
              type: "password",
              placeholder: "Enter your password",
            },
          ]}
        />

        <div className="mt-3 text-sm text-muted-foreground">
          Don&apos;t have an account?
          <Link
            href="/register"
            className="ml-1 text-sm text-primary hover:underline"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
