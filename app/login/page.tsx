"use client";

import { useRouter } from "next/navigation";

import supabaseBrowserClient from "@/utils/supabase/client";

import AuthLayout from "@/components/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm, ControllerRenderProps } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link"; // Import Link for navigation
import { FcGoogle } from "react-icons/fc"; // Import Google icon from react-icons

// Define the form schema using Zod
const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
});

export default function Login() {
  // Initialize react-hook-form with Zod resolver
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Function to handle form submission
  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const res = await supabaseBrowserClient.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });
      if (res.data) {
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  }

  // Function to handle Google login
  function handleGoogleLogin() {
    supabaseBrowserClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: 'http://localhost:3000/auth/callback'
      }
    });
  }

  return (
    <AuthLayout>
      <Card className="hover:scale-[1.01]">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome Back!</CardTitle>
          <p className="text-sm text-gray-600 mt-2">Sign in to your account</p>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              {" "}
              {/* Increased spacing */}
              <FormField
                control={form.control}
                name="email"
                render={({
                  field,
                }: {
                  field: ControllerRenderProps<
                    z.infer<typeof formSchema>,
                    "email"
                  >;
                }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700">
                      Email Address
                    </FormLabel>{" "}
                    {/* More descriptive label */}
                    <FormControl>
                      <Input
                        placeholder="you@example.com" // More professional placeholder
                        {...field}
                        className="focus-visible:ring-blue-500 focus-visible:ring-offset-0" // Custom focus ring
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />{" "}
                    {/* Ensure error messages are visible */}
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({
                  field,
                }: {
                  field: ControllerRenderProps<
                    z.infer<typeof formSchema>,
                    "password"
                  >;
                }) => (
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
              {/* Forgot Password Link */}
              <div className="text-right text-sm">
                <Link
                  href="/forgot-password"
                  className="text-blue-600 hover:underline font-medium"
                >
                  Forgot password?
                </Link>
              </div>
              {/* Login Button */}
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition-colors duration-200"
              >
                Login
              </Button>
            </form>
          </Form>

          {/* Separator for social login */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300"></span>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-gray-500">
                Or continue with
              </span>
            </div>
          </div>

          {/* Google Login Button */}
          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-2 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            onClick={handleGoogleLogin}
          >
            <FcGoogle className="h-5 w-5" /> {/* Google Icon */}
            Sign in with Google
          </Button>

          {/* Sign Up Link */}
          <div className="mt-6 text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-blue-600 hover:underline font-medium"
            >
              Sign Up
            </Link>
          </div>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
