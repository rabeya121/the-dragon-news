
import Navbar from "@/components/shared/Navbar";
import React from "react";

const AuthLayOut = ({ children }) => {
  return (
    <>
      <Navbar />
     
      {children}
    </>
  );
};

export default AuthLayOut;
