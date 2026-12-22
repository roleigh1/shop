import { createContext, useContext, useState } from "react";

const Context = createContext();

export function ContextProvider({ children }) {
  const [message, setMessage] = useState("");



  return (
    <Context.Provider value={{ message, setMessage }}>
      {children}
    </Context.Provider>
  );
}


export function useMessage() {
  const context = useContext(Context);

  if (!context) {
    throw new Error("useMessage must be used inside MessageProvider");
  }

  return context;
}
