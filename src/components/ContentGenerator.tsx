import { useState } from "react";
import axios from "../api/content";

const ContentGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");

  const generate = async () => {
    const res = await axios.post("/generate", { prompt });
    setResult(res.data.result);
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <textarea
        className="w-full p-2 border rounded mb-2"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your content prompt"
      />
      <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={generate}>
        Generate
      </button>
      {result && (
        <div className="mt-4 p-2 border rounded bg-gray-100">
          <h3 className="font-bold mb-2">Generated Content:</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
};

export default ContentGenerator;
