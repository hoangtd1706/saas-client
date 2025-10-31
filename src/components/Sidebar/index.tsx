import styled, { css } from "styled-components";
import useWindowSize from "../../utils/useWindowSize";
import { useAppContext } from "../../contexts/app.context";
import { LuGrid2X2Check, LuInfo, LuUnplug } from "react-icons/lu";
import { Flex, Popover, Separator, Text } from "@radix-ui/themes";

const MOBILE_BREAKPOINT = 768;

export default function Sidebar() {
  const { width } = useWindowSize();
  const { layout } = useAppContext();

  const isMobile = width ? width < MOBILE_BREAKPOINT : false;
  return (
    <SidebarStl.Wrap $isOpen={layout.sidebar} $isMobile={isMobile}>
      <SidebarStl.Content>
        <SidebarStl.AppOpen>
          <SidebarStl.Icon aria-hidden="true">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="card icon"
            >
              <rect
                x="2"
                y="5"
                width="20"
                height="14"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              <rect
                x="4"
                y="9"
                width="6"
                height="2"
                rx="0.5"
                fill="currentColor"
              />
              <circle cx="17" cy="10" r="1.2" fill="currentColor" />
              <path
                d="M3 17h18"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </SidebarStl.Icon>
          <SidebarStl.Info>
            <Text size={"3"} weight={"medium"}>
              Thiết bị
            </Text>
            <Popover.Root>
              <Popover.Trigger>
                <LuInfo />
              </Popover.Trigger>
              <Popover.Content size="1" maxWidth="300px">
                <Flex direction={"column"} gap={"0"}>
                  <Text size={"2"}>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Adipisci suscipit itaque ducimus architecto ad ut illo,
                    eligendi, autem recusandae quia, perspiciatis accusantium
                    quae odit rerum sunt harum fuga. Itaque, reprehenderit.
                  </Text>
                  <Separator my="3" size="3" />
                  <Flex gap={"4"} align={"center"}>
                    <Flex gap={"2"} align={"center"}>
                      <LuGrid2X2Check />
                      <Text size={"2"}>1.0.0</Text>
                    </Flex>

                    <Flex gap={"2"} align={"center"}>
                      <LuUnplug />
                      <Text size={"2"}>1.0.0</Text>
                    </Flex>
                  </Flex>
                </Flex>
              </Popover.Content>
            </Popover.Root>
          </SidebarStl.Info>
        </SidebarStl.AppOpen>
        <SidebarStl.Menu>sdlf</SidebarStl.Menu>
      </SidebarStl.Content>
    </SidebarStl.Wrap>
  );
}

const SidebarStl = {
  Wrap: styled.aside<{ $isOpen: boolean; $isMobile: boolean }>`
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    backdrop-filter: blur(3px);
    background: rgba(255, 255, 255, 0.6);
    border-right: 1px solid #e9ecef;
    flex-shrink: 0;
    transition: all 0.2s ease-in-out;
    overflow: hidden;

    ${({ $isMobile, $isOpen }) =>
      $isMobile
        ? css`
            position: absolute;
            z-index: 1000;
            height: 100%;
            width: 280px;
            transform: translateX(${$isOpen ? "0" : "-100%"});
          `
        : css`
            position: fixed;
            z-index: 1000;
            height: 100%;
            width: 280px;
            transform: translateX(${$isOpen ? "0" : "-100%"});
            white-space: nowrap;
          `}
  `,
  Content: styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    padding: 8px;
    background: transparent;
    overflow: hidden;
  `,
  AppOpen: styled.div`
    display: flex;
    flex-direction: row nowrap;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    height: 40px;
    border-radius: 6px;
    overflow: hidden;
  `,
  Icon: styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    align-items: center;
    width: 28px;
    height: 28px;
    background: #ea580c;
    color: white;
    border-radius: 6px;
    overflow: hidden;
  `,
  Info: styled.div`
    display: flex;
    flex-direction: row nowrap;
    justify-content: space-between;
    align-items: center;
    width: calc(100% - 28px - 8px);
    white-space: pre-wrap;
    overflow: hidden;
  `,
  Menu: styled.div`
    display: flex;
    flex-flow: column nowrap;
    width: 100%;
    height: calc(100% - 48px);
    background: transparent;
  `,
};
