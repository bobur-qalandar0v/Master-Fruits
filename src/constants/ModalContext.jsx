import { createContext, useState } from "react";

export const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [openShopModal, setOpenShopModal] = useState(false);
  const [isDrawer, setIsDrawer] = useState(false);

  return (
    <ModalContext.Provider
      value={{ openShopModal, setOpenShopModal, isDrawer, setIsDrawer }}
    >
      {children}
    </ModalContext.Provider>
  );
};
