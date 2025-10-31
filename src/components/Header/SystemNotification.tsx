import { Button, Text } from "@radix-ui/themes";
import { useEffect, useState } from "react";
import { LuBell } from "react-icons/lu";

export default function SystemNotification() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(Math.round(Math.random() * 10));
  }, []);
  return (
    <>
      <Button variant="soft" color="crimson">
        <LuBell size={"18px"} />
        <Text>{count}</Text>
      </Button>
    </>
  );
}
