import { useState } from "react";
import { apiFetch } from "@/lib/api";

export function useApiTest() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function testAPI() {
    try {
      setLoading(true);

      const res = await apiFetch("/");
      setMessage(res.message);

    } catch (error) {
      setMessage("API not connected ❌");
    } finally {
      setLoading(false);
    }
  }

  return {
    message,
    loading,
    testAPI,
  };
}