import React, { memo } from "react";
import HeroComponent from "../features/home/HeroComponent";
import ChatLayout from "../layouts/ChatLayout";

const Home = () => {
  return (
    <ChatLayout>
      <HeroComponent />
    </ChatLayout>
  );
};

export default memo(Home);
