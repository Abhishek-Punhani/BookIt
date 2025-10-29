import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Footer } from "@/components/Footer";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      {children}
      <Footer />
    </ProtectedRoute>
  );
}