import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../contexts/app.context";

export default function Callback() {
  //   const [searchParams] = useSearchParams();
  const { setIsAuthentication, setSystemLoading } = useAppContext();
  const navigate = useNavigate();

  //   const init = async () => {
  //     const code = searchParams.get("code");
  //     if (code !== null) {
  //       console.info("[Authentication] Start get authentication token");
  //       setLoading(true);
  //       try {
  //         const token = await authService.getAccessToken(code);
  //         sessionStorage.setItem(apiConfig.AccessTokenKey, token.access_token);
  //         localStorage.setItem(apiConfig.RefreshTokenKey, token.refresh_token);
  //         navigate("/");
  //         onChangeAuthentication(true, true);
  //       } catch {
  //         sessionStorage.removeItem("access_token");
  //         localStorage.removeItem("refresh_token");
  //         onChangeAuthentication(false, false);
  //       } finally {
  //         console.info("[Authentication] Welcome to Platform!");
  //         setLoading(false);
  //         navigate("/");
  //       }
  //       return;
  //     }
  //     console.info("[Authentication] No access code in authentication callback");
  //   };

  //   useEffect(() => {
  //     init();
  //     // eslint-disable-next-line react-hooks/exhaustive-deps
  //   }, []);

  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  const init = async () => {
    setSystemLoading(true);
    await sleep(1500);
    setIsAuthentication(true);
    setSystemLoading(false);
    navigate("/");
  };

  useEffect(() => {
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <></>;
}
