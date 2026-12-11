import React from "react";
import { RouterProvider } from "react-router-dom";
import Router from "./router/Router";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "10px",
            background: "#333",
            color: "#fff",
          },
        }}
      />
      <RouterProvider router={Router} />;
    </>
  );
};

export default App;
