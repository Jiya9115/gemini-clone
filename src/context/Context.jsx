import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  // Animated typing
  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 40 * index);
  };

  const onSent = async (prompt) => {
    const finalPrompt = prompt || input;
    if (!finalPrompt) return;

    setShowResult(true);
    setLoading(true);
    setResultData("");
    setRecentPrompt(finalPrompt);
    setPrevPrompts((prev) => [...prev, finalPrompt]);

    const response = await runChat(finalPrompt);

    // Format text
    let formatted = response
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
      .replace(/\*/g, "<br/>");

    const words = formatted.split(" ");
    words.forEach((word, i) => delayPara(i, word + " "));

    setLoading(false);
    setInput("");
  };

  const newChat = () => {
    setShowResult(false);
    setResultData("");
    setRecentPrompt("");
  };

  return (
    <Context.Provider
      value={{
        input,
        setInput,
        onSent,
        prevPrompts,
        recentPrompt,
        showResult,
        loading,
        resultData,
        newChat,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;
