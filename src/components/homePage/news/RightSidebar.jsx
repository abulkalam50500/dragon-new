"use client"

import { authClient } from "@/lib/auth-client";
import { FaGoogle, FaGithub } from "react-icons/fa";
const RightSidebar = () => {

  const handleGoogleSignIn =async()=>{

    const data = await authClient.signIn.social({
    provider: "google",
  });
  }
  
  const handleGithubSignIn =async()=>{

    const data = await authClient.signIn.social({
        provider: "github"
    })
  }


  return (
    <div>
      <h2 className="text-lg  font-bold mb-4">Login With</h2>
      <div className="flex flex-col gap-3">
        <button className="btn border-blue-500 text-blue-500" onClick={handleGoogleSignIn}>
          <FaGoogle /> Login With google
        </button>
        <button className="btn" onClick={handleGithubSignIn}>
          <FaGithub /> Login With github
        </button>
      </div>
    </div>
  );
};

export default RightSidebar;
