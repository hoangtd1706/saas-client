import { DropdownMenu, IconButton } from "@radix-ui/themes";
import { AnimatePresence, motion } from "framer-motion";
import { LuHouse, LuPanelLeft, LuUser } from "react-icons/lu";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";
import useWindowSize from "../../utils/useWindowSize";
import { useAppContext } from "../../contexts/app.context";
import SystemNotification from "./SystemNotification";
import Weather from "./Weather";

const animationVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
};

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const { isTablet } = useWindowSize();
  const { layout } = useAppContext();

  const goHome = () => {
    navigate("/");
  };

  return (
    <HeaderStl.Header>
      <AnimatePresence mode="wait">
        {location.pathname === "/" ? (
          <HeaderStl.HeaderButtonsWrapper
            key="weather"
            $isTablet={isTablet}
            variants={animationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Weather />
          </HeaderStl.HeaderButtonsWrapper>
        ) : (
          <HeaderStl.HeaderButtonsWrapper
            key="nav-buttons"
            $isTablet={isTablet}
            variants={animationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <IconButton variant="ghost" onClick={() => layout.toggleSidebar()}>
              <LuPanelLeft size={"18px"} />
            </IconButton>

            <IconButton variant="ghost" onClick={goHome}>
              <LuHouse size={"18px"} />
            </IconButton>
          </HeaderStl.HeaderButtonsWrapper>
        )}
      </AnimatePresence>

      <HeaderStl.HeaderButtonsWrapperRight>
        <SystemNotification />
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            <IconButton color="gray" variant="soft">
              <LuUser size={"18px"} />
            </IconButton>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content color="gray" variant="soft">
            <DropdownMenu.Item shortcut="⌘ E">Edit</DropdownMenu.Item>
            <DropdownMenu.Item shortcut="⌘ D">Duplicate</DropdownMenu.Item>
            <DropdownMenu.Separator />
            <DropdownMenu.Item shortcut="⌘ N">Archive</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </HeaderStl.HeaderButtonsWrapperRight>
    </HeaderStl.Header>
  );
}

const HeaderStl = {
  Header: styled.header`
    height: 48px;
    border-bottom: 1px solid #e9ecef;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 8px;
    font-weight: 500;
    backdrop-filter: blur(5px);
    background: rgba(255, 255, 255, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 1px 18px rgba(0, 0, 0, 0.1);
    flex-shrink: 0;
    position: sticky;
    top: 0;
    z-index: 1;
  `,
  HeaderButtonsWrapper: styled(motion.div)<{ $isTablet: boolean }>`
    display: flex;
    gap: 16px;
    align-items: center;
    margin-left: ${({ $isTablet }) => ($isTablet ? "70px" : "0")};
  `,
  HeaderButtonsWrapperRight: styled(motion.div)`
    display: flex;
    gap: 8px;
    align-items: center;
  `,
};
