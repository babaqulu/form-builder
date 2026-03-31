import React, { useMemo, useState } from "react";
import { useFormStore } from "../formSelector/formSelect";

function PublishModal({ open, onClose }) {
  const fields = useFormStore((s) => s.fields);
  const [activeTab, setActiveTab] = useState("share");
  const [copied, setCopied] = useState(null);

  const schemaJson = useMemo(() => {
    return JSON.stringify(fields, null, 2);
  }, [fields]);

  const publicLink = "https://flowform.app/view/0wueeahre";

const handleCopyLink = async () => {
  try {
    await navigator.clipboard.writeText(publicLink);
    setCopied("link");

    setTimeout(() => {
      setCopied(null);
    }, 2000);
  } catch (error) {
    console.error("Link copy failed", error);
  }
};

const handleCopyJson = async () => {
  try {
    await navigator.clipboard.writeText(schemaJson);
    setCopied("json");

    setTimeout(() => {
      setCopied(null);
    }, 2000);
  } catch (error) {
    console.error("JSON copy failed", error);
  }
};

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-[520px] rounded-3xl bg-white shadow-2xl border border-gray-200 overflow-hidden">
        <div className="flex items-start justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-green-100 border border-green-200 flex items-center justify-center text-green-600 text-sm">
              ✓
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Form Published
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Your form is live and ready to collect submissions.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 text-xl cursor-pointer"
          >
            ×
          </button>
        </div>

        <div className="px-6 border-b border-gray-100">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab("share")}
              className={`pb-4 pt-4 text-sm font-medium border-b-2 transition-all cursor-pointer ${
                activeTab === "share"
                  ? "text-gray-900 border-gray-900"
                  : "text-gray-400 border-transparent"
              }`}
            >
              Share
            </button>

            <button
              onClick={() => setActiveTab("schema")}
              className={`pb-4 pt-4 text-sm font-medium border-b-2 transition-all cursor-pointer ${
                activeTab === "schema"
                  ? "text-gray-900 border-gray-900"
                  : "text-gray-400 border-transparent"
              }`}
            >
              Schema Data
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === "share" ? (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase mb-3">
                  Public Link
                </p>

                <div className="flex gap-3">
                  <div className="flex-1 h-11 rounded-xl border border-gray-200 bg-gray-50 px-4 flex items-center text-sm text-gray-500 overflow-hidden">
                    {publicLink}
                  </div>

                  <button
                    onClick={handleCopyLink}
                    className="h-11 px-5 rounded-xl bg-black text-white font-medium hover:bg-gray-800 cursor-pointer"
                  >
                    {copied === "link" ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-5">
                <h3 className="text-base font-semibold text-indigo-900 mb-2">
                  Test your form
                </h3>
                <p className="text-sm text-indigo-700 leading-6">
                  Copy the link above and open it in a new tab to test the
                  submission flow exactly as your users will see it.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                  JSON Schema
                </p>

                <button
                  onClick={handleCopyJson}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-800 cursor-pointer"
                >
                  {copied === "json" ? "Copied!" : "Copy JSON"}
                </button>
              </div>

              <div className="rounded-2xl bg-[#0f172a] text-white p-5 max-h-[300px] overflow-auto">
                <pre className="text-sm leading-6 whitespace-pre-wrap break-words">
                  {schemaJson}
                </pre>
              </div>

              <p className="text-xs text-gray-400 leading-5">
                This JSON represents your form structure and can be used to
                render the form in other applications.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PublishModal;