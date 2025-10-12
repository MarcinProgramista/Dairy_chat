import { useState, useRef, useEffect } from "react";
import { getCategoryFromPath } from "../../utils/categoryUtils";
import ButtonToggel from "../ui/Chatbot/ButtonToggel/ButtonToggel";
import SpanComent from "../ui/Chatbot/SpanComent/SpanComent";
import SpanClose from "../ui/Chatbot/SpanClose/SpanClose";
import ChatHeader from "../ui/Chatbot/ChatHeader/ChatHeader";
import HeaderInfo from "../ui/Chatbot/HeaderInfo/HeaderInfo";
import ChatbotIcon from "../ui/Chatbot/ChatbotIcon/ChatbotIcon";
import LogoText from "../ui/Chatbot/LogoText/LogoText";
import ButtonHeader from "../ui/Chatbot/ButtonHeader/ButtonHeader";
import ChatBody from "../ui/Chatbot/ChatBody/ChatBody";
import MessageRow from "../ui/Chatbot/MessageRow/MessageRow";
import ChatFooter from "../ui/Chatbot/ChatFooter/ChatFooter";
import ChatForm from "../ui/Chatbot/ChatForm/ChatForm";
import ChatbotPopup from "../ui/Chatbot/ChatbotPopup/ChatbotPopup";
import Message from "../ui/Chatbot/Message/Message"
import ChatMessage from "../ui/Chatbot/ChatMessage/ChatMessage"

const ChatbotContainer = ({ note, categoryName }) => {
  const chatBodyRef = useRef();
  const [isOpen, setIsOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    {
      hideInChat: true,
      role: "model",
      text: "App: Dairy, Created by Czapla Marcin...",
    },
  ]);

  useEffect(() => {
    if (note) {
      setChatHistory((prev) => [
        ...prev,
        {
          hideInChat: true,
          role: "model",
          text: `Title: ${note.title}. Content: ${note.content}. Created: ${note.created}`,
        },
      ]);
    }
  }, [note]);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const generateBotResponse = async (history) => {
  // Helper function to update chat history
  const updateHistory = (text, isError = false) => {
    setChatHistory((prev) => [
      ...prev.filter((msg) => msg.text !== "Thinking..."),
      { role: "model", text, isError },
    ]);
  };

  // Format chat history for API request
  history = history.map(({ role, text }) => ({ role, parts: [{ text }] }));

  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: history }),
  };

  try {
    // Build correct API URL
    const url = `${import.meta.env.VITE_API_BASE}?key=${import.meta.env.VITE_API_KEY}`;

    const response = await fetch(url, requestOptions);

    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error(`API returned no JSON (status ${response.status})`);
    }

    if (!response.ok) {
      throw new Error(data?.error?.message || `Error ${response.status}`);
    }

    // Clean and update chat history with bot's response
    const apiResponseText = data.candidates[0].content.parts[0].text
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .trim();

    updateHistory(apiResponseText);
  } catch (error) {
    updateHistory(error.message, true);
  }
};


  return (
    <>
      <ButtonToggel
        $category={getCategoryFromPath(location.pathname)}
        onClick={() => setIsOpen(!isOpen)}
      >
        {!isOpen && (
          <SpanComent
            $category={getCategoryFromPath(location.pathname)}
            className="material-symbols-rounded"
          >
            mode_comment
          </SpanComent>
        )}

        {isOpen && (
          <SpanClose
            $category={getCategoryFromPath(location.pathname)}
            className="material-symbols-rounded"
          >
            close
          </SpanClose>
        )}
      </ButtonToggel>

      
     {/* {isOpen && ( */}
      <ChatbotPopup
        $isOpen={isOpen}
        $category={getCategoryFromPath(location.pathname)}
      >
        {/* Chatbot Header */}
        <ChatHeader>
          <HeaderInfo>
            <ChatbotIcon $category={getCategoryFromPath(location.pathname)} />
            <LogoText $category={getCategoryFromPath(location.pathname)}>
              Chatbot
            </LogoText>
          </HeaderInfo>
          <ButtonHeader
            onClick={() => setIsOpen(!isOpen)}
            className="material-symbols-rounded"
          >
            keyboard_arrow_down
          </ButtonHeader>
        </ChatHeader>
        <ChatBody ref={chatBodyRef}>
          <MessageRow $role={"model"}>
            <ChatbotIcon $category={getCategoryFromPath(location.pathname)} />
            <Message $bot>
              Hey there 👋 <br /> How can I help you today?
            </Message>
          </MessageRow>
          {/* Render the chat history dynamically */}
          {chatHistory.map((chat, index) => (
            <ChatMessage
              key={index}
              chat={chat}
              $category={getCategoryFromPath(location.pathname)}
            />
          ))}
        </ChatBody>
        {/* Chatbot Footer */}
        <ChatFooter>
          <ChatForm
            chatHistory={chatHistory}
            setChatHistory={setChatHistory}
            generateBotResponse={generateBotResponse}
          />
          <i>Coach AI. can make mistakes. So check recived info</i>
        </ChatFooter>
      </ChatbotPopup>
    </>
  );
};

export default ChatbotContainer