
import { Copy } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useState } from "react";

import AiModal from "./AiModal";

const ViewPaste = () => {
  const { id } = useParams();
  const pastes = useSelector((state) => state.paste.pastes);

  // Get the selected paste
  const paste = pastes.find((p) => p._id === id);

  // Modal state~
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [aiTitle, setAiTitle] = useState("");
  const [aiContent, setAiContent] = useState("");

  // Summarize content with HuggingFace
  const aiFormat = async () => {
    try {
      const response = await fetch(
        "https://api-inference.huggingface.co/models/facebook/bart-large-cnn",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_HF_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: paste.content, // only summarize content
          }),
        }
      );

      const data = await response.json();

      if (data.error) {
        toast.error("AI Error: " + data.error);
        return;
      }

      let raw = data[0]?.summary_text || paste.content;

      // Clean unwanted text
      raw = raw.replace(/Fix grammar.*?\{?}/gi, "").trim();
      raw = raw.replace(/Return.*?\{?}/gi, "").trim();
      raw = raw.replace(/Back to.*$/gi, "").trim();

      setAiTitle(paste.title); // keep original title
      setAiContent(raw);
      setIsModalOpen(true);
    } catch (err) {
      toast.error("Failed to fetch AI response");
    }
  };

  

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-5 items-start">
        <div className="w-full flex flex-row gap-x-4 justify-between items-center">
          <input
            type="text"
            placeholder="Title"
            value={paste.title}
            disabled
            className="w-[85%] text-black border border-input rounded-md p-2"
          />

          {/* Summary Button */}
          <button
            className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-5 py-2.5"
            onClick={aiFormat}
          >
            Summary
          </button>
        </div>

        <div className="w-full flex flex-col items-start relative rounded bg-opacity-10 border border-[rgba(128,121,121,0.3)] backdrop-blur-2xl">
          <div className="w-full rounded-t flex items-center justify-between gap-x-4 px-4 py-2 border-b border-[rgba(128,121,121,0.3)]">
            <div className="w-full flex gap-x-[6px] items-center select-none">
              <div className="w-[13px] h-[13px] rounded-full bg-[rgb(255,95,87)]" />
              <div className="w-[13px] h-[13px] rounded-full bg-[rgb(254,188,46)]" />
              <div className="w-[13px] h-[13px] rounded-full bg-[rgb(45,200,66)]" />
            </div>
            {/* Copy button */}
            <div className="w-fit flex items-center px-4">
              <button
                className="flex justify-center items-center group"
                onClick={() => {
                  navigator.clipboard.writeText(paste.content);
                  toast.success("Copied to Clipboard");
                }}
              >
                <Copy className="group-hover:text-green-600" size={20} />
              </button>
            </div>
          </div>

          {/* Content Area */}
          <textarea
            value={paste.content}
            disabled
            placeholder="Write Your Content Here...."
            className="w-full p-3 focus-visible:ring-0"
            style={{ caretColor: "#000" }}
            rows={20}
          />
        </div>

        {/* AI Modal */}
        <AiModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          aiTitle={aiTitle}
          aiContent={aiContent}
          onAccept={() => setIsModalOpen(false)} // here accept just closes modal
        />
      </div>
    </div>
  );
};

export default ViewPaste;
