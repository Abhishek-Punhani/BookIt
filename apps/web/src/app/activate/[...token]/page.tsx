"use client";
import axios from "axios";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { API_CONFIG } from "@/config";

export default function ActivateEmail() {
  const router = useRouter();
  const params = useParams();
  const token = Array.isArray(params.token)
    ? params.token.join("")
    : params.token;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      async function verifyToken() {
        try {
          const res = await axios.post(
            `${API_CONFIG.AUTH_SERVER}/api/auth/verify-email`,
            { token }
          );
          if (res.status === 200) {
            toast.success("Email Verified! You can now login to your account.");
          } else {
            throw new Error("Verification failed");
          }
        } catch (error) {
          const errorMessage =
            axios.isAxiosError(error) && error.response?.data?.message
              ? error.response.data.message
              : "Failed to verify email.";
          toast.error(errorMessage);
        } finally {
          setLoading(false);
        }
      }
      verifyToken();
    }
  }, [token]);

  useEffect(() => {
    if (!loading) {
      router.replace("/auth/login");
    }
  }, [loading, router]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
      }}
    >
      Loading ...
    </div>
  );
}
