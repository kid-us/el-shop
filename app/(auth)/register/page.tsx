"use client"

import { FormHandler } from "@/components/form/formHandler"
import { ShoppingBag } from "lucide-react"
import Link from "next/link"
import * as Yup from "yup"

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  username: Yup.string()
    .min(2, "Username must be at least 2 characters")
    .required("Username is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
})

type FormValues = {
  username: string
  email: string
  password: string
  confirmPassword: string
}

const RegisterPage = () => {
  const initialValues: FormValues = {
    email: "",
    password: "",
    confirmPassword: "",
    username: "",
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
            Register for an account
          </h1>
          <p className="mb-7 text-xs text-muted-foreground">
            Create your account and get started.
          </p>
        </div>

        <FormHandler<FormValues>
          initialValues={initialValues}
          validationSchema={validationSchema}
          primaryActionLabel="Register"
          onSubmit={handleSubmit}
          formFields={[
            {
              name: "username",
              label: "Username",
              type: "text",
              placeholder: "Enter your username",
            },
            {
              name: "email",
              label: "Email",
              type: "email",
              placeholder: "Enter your email",
            },
            {
              name: "password",
              label: "Password",
              type: "password",
              placeholder: "Enter your password",
            },
            {
              name: "confirmPassword",
              label: "Confirm Password",
              type: "password",
              placeholder: "Match your password",
            },
          ]}
        />
        <div className="mt-3 text-sm text-muted-foreground">
          Already have an account?
          <Link
            href="/login"
            className="ml-1 text-sm text-primary hover:underline"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
