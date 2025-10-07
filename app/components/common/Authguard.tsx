"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "../../Context/Authcontext";
import LoadingSpinner from "./LoadSpinner";

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles?: Array<"admin">; // only admin now
}

export default function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, loading, user } = useAuth();
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    console.log("AuthGuard:", { loading, isAuthenticated, user, allowedRoles, path: pathname });
  }, [loading, isAuthenticated, user, allowedRoles, pathname]);

  const isAllowed = useMemo(() => {
    if (!allowedRoles || allowedRoles.length === 0) return true;
    const role = user?.userType ?? undefined;
    if (!role) return false;
    return allowedRoles.includes(role as "admin");
  }, [allowedRoles, user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated && !redirecting) {
    setRedirecting(true);
    router.replace(`/auth?from=${encodeURIComponent(pathname || "/")}`);
    return null;
  }

  if (isAuthenticated && !isAllowed && !redirecting) {
    setRedirecting(true);
    router.replace("/");
    return null;
  }

  return <>{children}</>;
}
