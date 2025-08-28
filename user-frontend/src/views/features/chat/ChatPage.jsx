import { Button } from "@/components/ui/button";
import MultipleSelector from "@/components/ui/multiselect";
import { Send } from "lucide-react";

const aiModels = [
    {
        value: "gemini",
        label: "Gemini",
    },
    {
        value: "chatgpt",
        label: "Chat GPT",
    },
    {
        value: "gork",
        label: "Gork",
    },
    {
        value: "claude",
        label: "Claude",
    },
    {
        value: "deepseek",
        label: "DeepSeek",
    },
    {
        value: "sonar",
        label: "Sonar",
    }
]

const ChatPage = () => {
    return (
        <div className="flex flex-wrap fixed items-center justify-evenly overflow-hidden bottom-4 gap-2 p-2">
            <MultipleSelector
                commandProps={{
                    label: "Select Models",
                }}
                value={aiModels.slice(0, 2)}
                defaultOptions={aiModels}
                placeholder="Select AI Models"
                hideClearAllButton
                hidePlaceholderWhenSelected
                emptyIndicator={<p className="text-center text-sm">No results found</p>} />
            <textarea placeholder="Type your message..." className="flex-grow rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-0 border-0 focus-within:bg-gray-600"></textarea>
            <Button size="icon" className="h-8 w-8 rounded-full hover:bg-gray-50">
                <Send className="h-5 w-5" />
            </Button>
        </div>

    );
}

export default ChatPage;