"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function TestSupabasePage() {
  const [status, setStatus] = useState("Testing connection...");

  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        setStatus(`❌ Connection Failed: ${error.message}`);
      } else {
        setStatus("✅ Successfully connected to Supabase!");
      }
    }

    testConnection();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white text-2xl">
      {status}
    </div>
  );
}