/**
 * Redux Provider Component
 */

"use client";

import { Provider } from "react-redux";
import { store } from "@/store";
import { useEffect, useState } from "react";

interface ReduxProviderProps {
  children: React.ReactNode;
}

export function ReduxProvider({ children }: ReduxProviderProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Prevent hydration mismatch by only rendering on client
  if (!isClient) {
    return <div>{children}</div>;
  }

  return <Provider store={store}>{children}</Provider>;
}
