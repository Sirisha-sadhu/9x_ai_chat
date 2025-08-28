import Home from "@/views/pages/Home";
import ChatLayout from "./views/layouts/ChatLayout";
import ChatPage from "./views/features/chat/ChatFooter";

const allRoutesMapper = [
  {
    path: "/",
    component: (
      <Home />
    ),
  },
  {
    path: '/chat',
    component: (
      <ChatLayout>
        <ChatPage />
      </ChatLayout>
    )
  }
];

export default allRoutesMapper;
