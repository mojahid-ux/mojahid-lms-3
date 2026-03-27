import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/ui/themeToggle";
import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaArrowLeft } from "react-icons/fa"


export default function LoginPage() {
    return (
        <main>
            <Link href="/" className={buttonVariants({ variant: "outline" }) + "absolute top-4 left-4"}>
               <FaArrowLeft className="w-2 "/> Back to Home
            </Link>

            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>

            <div className="flex flex-col gap-3 items-center justify-center h-screen">
                <Link href="/" className="text-md font-bold flex items-center gap-2">
                    <Image src="/logo.jpeg" alt="MojahidLMS" width={40} height={40} /> MojahidLMS
                </Link>
                <Card className="w-full max-w-sm">
                    <CardHeader>
                        <CardTitle className="text-xl">Please, Login to Continue</CardTitle>
                        <CardDescription>Login to your account using Github or Email</CardDescription>

                        <button className={buttonVariants({ variant: "outline" }) + " mt-4 w-full flex items-center justify-center gap-2"}>
                            <FaGithub className="w-5 h-5"/> Login with Github
                        </button>

                        <div className="flex items-center my-5">
                            <div className="flex-grow border-t border-gray-600"></div>

                            <span className="mx-4 text-gray-400 text-xs uppercase tracking-wide">
                                Or continue with
                            </span>

                            <div className="flex-grow border-t border-gray-600"></div>
                        </div>


                        <div className="w-full flex flex-col gap-3">
                            <Label htmlFor="email" className="text-md font-medium">Email</Label>
                            <Input 
                                placeholder="m@example.com"
                                id="email"
                                type="email"
                                className="placeholder:text-md text-sm"
                            />

                            <button className={buttonVariants({ variant: "outline" }) + " mt-2 w-full"}>
                                Continue with Email
                            </button>

                        </div>
                    </CardHeader>
                </Card>

                <div className="text-sm text-gray-500 mt-4">
                    By continuing, you agree to our{" "} <a href="/terms" className="underline hover:text-gray-700">Terms of Services</a>{" "} and{" "} <a href="/privacy" className="underline hover:text-gray-700">Privacy Policy</a>.
                </div>

            </div>
        </main>
    );
}