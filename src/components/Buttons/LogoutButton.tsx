"use client";

import userSignOut from "@/hooks/userSignOut";
import { Loader2Icon, LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "../shadcnui/button";
import { toast } from "react-toastify";

const LogoutButton = () => {
  const [loading, setLoading] = useState(false);
  const { replace } = useRouter();

  const logoutHandler = async () => {
    setLoading(true);
    const { isSuccess, message } = await userSignOut();

    if (!isSuccess) {
      toast.error(message);
    }

    if (isSuccess) {
      toast.success(message);
      replace("/user/login");
    }

    setLoading(false);
  };

  return (
    <Button
      onClick={logoutHandler}
      disabled={loading}
      type="button"
      variant={"destructive"}
      className="cursor-pointer">
      {loading ?
        <>
          <Loader2Icon className="animate-spin" /> Logging out...
        </>
      : <>
          <LogOutIcon /> Logout
        </>
      }
    </Button>
  );
};

export default LogoutButton;
