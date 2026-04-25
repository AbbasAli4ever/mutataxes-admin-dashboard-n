import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Communication & Support | MuteTaxes",
  description: "Connect with your accountant and get support",
};

export default function CommunicationSupport() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Coming Soon
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Communication & Support - Admin Dashboard
        </p>
      </div>
    </div>
  );
}
