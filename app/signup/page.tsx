"use client";

import supabaseBrowserClient from "@/utils/supabase/client";

import AuthLayout from "@/components/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// Label is not directly used with react-hook-form's FormLabel, but kept if needed elsewhere.
// import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm, ControllerRenderProps } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link"; // Import Link for navigation
import { FcGoogle } from "react-icons/fc"; // Import Google icon from react-icons

// Define the form schema using Zod
const formSchema = z.object({
  fullName: z.string().min(3, { message: "Full name is required, (atleast 3 characters)"}),
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  confirmPassword: z.string().min(6, { message: "Confirm password must be at least 6 characters." }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match.",
  path: ["confirmPassword"], // This ensures the error message appears under the confirm password field
});

export default function Signup() {
  // Initialize react-hook-form with Zod resolver
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Function to handle form submission
  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    })

    if(res.ok) {
      alert('Registration successful, please check your email for verification')
    } else {
      const error = await res.json()
      console.error('Registration failed:', error)
    }
    } catch (error) {
      console.error('Registration failed:', error)
    }
  }

  // Function to handle Google signup
  function handleGoogleSignup() {
    supabaseBrowserClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: 'http://localhost:3000/auth/callback'
      }
    });
  }

  return (
    <AuthLayout>
      {/* Main container with a subtle gradient background and centering */}
        {/* Signup Card with enhanced styling */}
        <Card className="transform transition-all duration-300 hover:scale-[1.01]">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Create Your Account</CardTitle>
            <p className="text-sm text-gray-600 mt-2">Sign up to get started</p>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5"> {/* Increased spacing */}
              <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }: { field: ControllerRenderProps<z.infer<typeof formSchema>, "fullName"> }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Full Name</FormLabel> {/* More descriptive label */}
                      <FormControl>
                        <Input
                          placeholder="Full Name" // More professional placeholder
                          {...field}
                          className="focus-visible:ring-blue-500 focus-visible:ring-offset-0" // Custom focus ring
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" /> {/* Ensure error messages are visible */}
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }: { field: ControllerRenderProps<z.infer<typeof formSchema>, "email"> }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Email Address</FormLabel> {/* More descriptive label */}
                      <FormControl>
                        <Input
                          placeholder="you@example.com" // More professional placeholder
                          {...field}
                          className="focus-visible:ring-blue-500 focus-visible:ring-offset-0" // Custom focus ring
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" /> {/* Ensure error messages are visible */}
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }: { field: ControllerRenderProps<z.infer<typeof formSchema>, "password"> }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="••••••••" // More secure-looking placeholder
                          {...field}
                          className="focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }: { field: ControllerRenderProps<z.infer<typeof formSchema>, "confirmPassword"> }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Confirm Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          {...field}
                          className="focus-visible:ring-blue-500 focus-visible:ring-offset-0"
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
                {/* Signup Button */}
                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition-colors duration-200"
                >
                  Sign Up
                </Button>
              </form>
            </Form>

            {/* Separator for social login */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-300"></span>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">Or continue with</span>
              </div>
            </div>

            {/* Google Signup Button */}
            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-2 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              onClick={handleGoogleSignup}
            >
              <FcGoogle className="h-5 w-5" /> {/* Google Icon */}
              Sign up with Google
            </Button>

            {/* Login Link */}
            <div className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-600 hover:underline font-medium">
                Login
              </Link>
            </div>
          </CardContent>
        </Card>
    </AuthLayout>
  );
}
