import { RouterProvider } from "react-router";
import { HeroUIProvider } from "@heroui/react";
import { Bounce, ToastContainer } from "react-toastify";
import AuthContextProvider from "./Context/AuthContext";
import { router } from "./Routing/routes";

function App() {

  return (
    <>
      <AuthContextProvider>
        <HeroUIProvider>
          <RouterProvider router={router} />
        </HeroUIProvider>
      </AuthContextProvider>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
}

export default App;
