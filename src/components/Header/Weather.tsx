import { useEffect, useState } from "react";
import styled from "styled-components";
import { LuCloudSun } from "react-icons/lu";

const WeatherRoot = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Greeting = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: #374151;
`;

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return "Chào buổi sáng";
  }
  if (hour >= 12 && hour < 18) {
    return "Chào buổi chiều";
  }
  if (hour >= 18 && hour < 22) {
    return "Chào buổi tối";
  }
  return "Chúc ngủ ngon";
};

export default function Weather() {
  const [greeting, setGreeting] = useState(getGreeting());

  useEffect(() => {
    const interval = setInterval(() => {
      setGreeting(getGreeting());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <WeatherRoot>
      <LuCloudSun size={"24px"} color="#f59e0b" />
      <Greeting>{`${greeting}, Hoàng!`}</Greeting>
    </WeatherRoot>
  );
}
