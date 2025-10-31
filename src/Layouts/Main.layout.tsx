import styled, { css } from "styled-components";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import useWindowSize from "../utils/useWindowSize";
import Header from "../components/Header";
import { useAppContext } from "../contexts/app.context";
import Sidebar from "../components/Sidebar";

import Background from "../components/Background";

const MOBILE_BREAKPOINT = 768;

export default function MainLayout() {
  const { width } = useWindowSize();
  const isMobile = width ? width < MOBILE_BREAKPOINT : false;
  const location = useLocation();

  const { layout } = useAppContext();

  useEffect(() => {
    if (location.pathname === "/") {
      layout.toggleSidebar(false);
    } else {
      layout.toggleSidebar(!isMobile);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, isMobile]);

  return (
    <LayoutStl.Container>
      <LayoutStl.Background>
        <Background />
      </LayoutStl.Background>
      <Sidebar />
      <LayoutStl.MainContentWrapper
        $isSidebarOpen={layout.sidebar}
        $isMobile={isMobile}
      >
        <Header />
        <LayoutStl.Content>
          <Outlet />
        </LayoutStl.Content>
      </LayoutStl.MainContentWrapper>
      <LayoutStl.Backdrop
        $isOpen={layout.sidebar}
        $isMobile={isMobile}
        onClick={() => layout.toggleSidebar()}
      />
    </LayoutStl.Container>
  );
}

const LayoutStl = {
  Background: styled.div`
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    top: 0;
    left: 0;
    width: 100svw;
    height: 100svh;
    z-index: -1;
  `,
  Container: styled.div`
    display: flex;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    position: relative;
  `,

  MainContentWrapper: styled.div<{
    $isSidebarOpen: boolean;
    $isMobile: boolean;
  }>`
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    overflow: hidden;
    transition: margin-left 0.2s ease-in-out;
    ${({ $isMobile, $isSidebarOpen }) =>
      !$isMobile &&
      css`
        margin-left: ${$isSidebarOpen ? "280px" : "0"};
      `}
  `,
  Header: styled.header`
    height: 48px;
    border-bottom: 1px solid #e9ecef;
    display: flex;
    align-items: center;
    padding: 0 16px;
    font-weight: 500;
    background-color: #ffffff;
    flex-shrink: 0;
  `,
  HeaderButtonsWrapper: styled.div<{ $show: boolean; $isTablet: boolean }>`
    display: flex;
    align-items: center;
    transition: all 0.3s ease-in-out;
    opacity: ${({ $show }) => ($show ? 1 : 0)};
    transform: ${({ $show }) =>
      $show ? "translateX(0)" : "translateX(-20px)"};
    pointer-events: ${({ $show }) => ($show ? "auto" : "none")};
    margin-left: ${({ $isTablet }) => ($isTablet ? "70px" : "0")};
  `,
  Content: styled.div`
    flex-grow: 1;
    overflow-y: auto;
  `,
  ToggleButton: styled.button`
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
    margin-right: 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    width: 24px;
    height: 24px;

    span {
      width: 100%;
      height: 2px;
      background-color: #333;
      border-radius: 2px;
    }
  `,
  Backdrop: styled.div<{ $isOpen: boolean; $isMobile: boolean }>`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(201, 201, 201, 0.5);
    z-index: 999;
    transition: opacity 0.3s ease-in-out, visibility 0.3s ease-in-out;

    ${({ $isOpen, $isMobile }) =>
      $isMobile && $isOpen
        ? css`
            opacity: 1;
            visibility: visible;
          `
        : css`
            opacity: 0;
            visibility: hidden;
          `}
  `,
};
