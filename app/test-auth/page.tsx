"use client";

import { useState } from "react";
import { signUp } from "@/lib/supabase/auth";

export default function TestAuthPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSignUp() {
    try {
      setLoading(true);

      const email = `test${Date.now()}@gmail.com`;
      const password = "Password@123";

      await signUp(email, password);

      setMessage(`✅ User created successfully: ${email}`);
    } catch (err: any) {
      console.error(err);
      setMessage(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="space-y-6 text-center">
        <h1 className="text-3xl font-bold">Supabase Authentication Test</h1>

        <button
          onClick={handleSignUp}
          disabled={loading}
          className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          {loading ? "Creating..." : "Create Test User"}
        </button>

        <p>{message}</p>
      </div>
    </div>
  );
}