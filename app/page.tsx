import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ui/themeToggle";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="text-3xl flex justify-center items-center h-screen">
        <Card className="w-full max-w-sm h-auto">
          <CardHeader>
            <CardTitle className="text-xl">Welcome to MojahidLMS</CardTitle>
            <CardDescription className="mt-3">
              Your one-stop solution for online learning and course management.
            </CardDescription>

            <Link href="/login" className={buttonVariants({ variant: "outline" }) + " mt-6 w-full"}>
              Get Started
            </Link>

          </CardHeader>
        </Card>
      </div>

    </main>
  );
}
