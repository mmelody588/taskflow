import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-100 p-6">
      <Card className="mb-4 max-w-md p-6">
        <h1 className="text-4xl font-bold text-indigo-700">Welcome to TaskFlow</h1>
        <p className="mt-2 text-gray-600">A simple task management app.</p>
      </Card>
      <Button>Get Started</Button>
    </main>
  );
}