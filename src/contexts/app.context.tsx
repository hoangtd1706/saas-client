import {
  createContext,
  useContext,
  useState,
  type PropsWithChildren,
} from "react";

interface LayoutState {
  sidebar: boolean;
  toggleSidebar: (open?: boolean) => void;
}

interface AppStore {
  layout: LayoutState;
  systemLoading: boolean;
  setSystemLoading: (loading: boolean) => void;

  isAuthentication: boolean;
  setIsAuthentication: (isAuthentication: boolean) => void;
}

const AppContext = createContext<AppStore>({
  layout: {
    sidebar: true,
    toggleSidebar: () => {},
  },
  systemLoading: false,
  setSystemLoading: () => {},

  isAuthentication: false,
  setIsAuthentication: () => {},
});

export default function AppContextProvider({ children }: PropsWithChildren) {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAuthentication, setIsAuthentication] = useState(false);

  const toggleSidebar = (open?: boolean) => {
    if (open !== undefined) return setOpenSidebar(open);
    return setOpenSidebar((pre) => !pre);
  };

  return (
    <AppContext.Provider
      value={{
        layout: {
          sidebar: openSidebar,
          toggleSidebar: toggleSidebar,
        },

        systemLoading: loading,
        setSystemLoading: setLoading,

        isAuthentication: isAuthentication,
        setIsAuthentication: setIsAuthentication,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext = () => useContext(AppContext);
