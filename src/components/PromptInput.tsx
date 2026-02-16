import { useState } from "react";
import { generateContent } from "../api/content";
import ResultCard from "./ResultCard";

const PromptInput = () => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = async () => {
    if (!prompt) return;
    const res = await generateContent(prompt);
    setResult(res.result);
  };

  return (
    <div className="p-4">
      <textarea
        className="w-full p-2 border rounded"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your content prompt..."
      />
      <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded" onClick={handleGenerate}>
        Generate
      </button>
      {result && <ResultCard result={result} />}
    </div>
  );
};

export default PromptInput;
