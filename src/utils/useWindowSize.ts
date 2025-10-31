import { useState, useEffect } from "react";

export interface IWindowSize {
  width: number;
  height: number;
  isTablet: boolean;
}

const useWindowSize = () => {
  const [screenSize, setScreenSize] = useState<IWindowSize>({
    width: window.innerWidth,
    height: window.innerHeight,
    isTablet: false,
  });

  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isIOS = /iphone|ipad|ipod/.test(userAgent);
      const isMac = /macintosh/.test(userAgent);

      // Check for iPadOS
      const isIPadOS = isMac && navigator.maxTouchPoints > 1 && isIOS;

      // Check for Android tablet
      const isAndroidTablet = /android/.test(userAgent) && !/mobile/.test(userAgent);

      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
        isTablet: isIPadOS || isAndroidTablet,
      });
    };

    checkDevice();

    window.addEventListener("resize", checkDevice);

    return () => {
      window.removeEventListener("resize", checkDevice);
    };
  }, []);

  return screenSize;
};

export default useWindowSize;