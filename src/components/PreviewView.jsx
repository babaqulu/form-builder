import React from "react";
import { useFormStore } from "../formSelector/formSelect";

function PreviewView() {
  const fields = useFormStore((s) => s.fields);

  const renderPreviewField = (field) => {
    switch (field.type) {
      case "text":
        return (
          <input
            type="text"
            placeholder={field.placeholder || ""}
            required={field.required}
            className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 outline-none focus:border-gray-300"
          />
        );

      case "number":
        return (
          <input
            type="number"
            placeholder={field.placeholder || ""}
            required={field.required}
            className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 outline-none focus:border-gray-300"
          />
        );

      case "date":
        return (
          <input
            type="date"
            required={field.required}
            className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 outline-none focus:border-gray-300"
          />
        );

      case "textarea":
        return (
          <textarea
            rows={field.rows ?? 4}
            placeholder={field.placeholder || ""}
            required={field.required}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 outline-none resize-none focus:border-gray-300"
          />
        );

      case "dropdown":
        return (
          <select
            required={field.required}
            defaultValue=""
            className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 outline-none focus:border-gray-300"
          >
            <option value="" disabled>
              Select an option
            </option>
            {(field.options ?? []).map((opt, idx) => (
              <option key={idx} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );

      case "radio":
        return (
          <div className="space-y-3">
            {(field.options ?? []).map((opt, idx) => (
              <label key={idx} className="flex items-center gap-3 text-sm text-gray-700">
                <input
                  type="radio"
                  name={field.id}
                  value={opt}
                  required={field.required}
                  className="w-4 h-4"
                />
                {opt}
              </label>
            ))}
          </div>
        );

      case "checkbox":
        return (
          <div className="space-y-3">
            {(field.options ?? []).map((opt, idx) => (
              <label key={idx} className="flex items-center gap-3 text-sm text-gray-700">
                <input
                  type="checkbox"
                  value={opt}
                  defaultChecked={field.defaultChecked}
                  className="w-4 h-4"
                />
                {opt}
              </label>
            ))}
          </div>
        );

      default:
        return (
          <div className="text-sm text-red-500">
            Unknown type: {field.type}
          </div>
        );
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f5f5] px-6 py-10">
      <div className="max-w-[640px] mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-8 pt-8 pb-6 border-b border-gray-100">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Untitled Form
          </h1>
          <p className="text-base text-slate-500 mt-3">
            Please fill out the details below.
          </p>
        </div>

        <form className="px-8 py-8 space-y-8">
          {fields.map((field) => (
            <div key={field.id} className="space-y-3">
              <label className="block text-base font-medium text-slate-800">
                {field.label}
                {field.required && (
                  <span className="text-red-500 ml-1">*</span>
                )}
              </label>

              {renderPreviewField(field)}
            </div>
          ))}

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-black text-white text-sm font-semibold hover:bg-gray-900 transition-colors cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
    </main>
  );
}

export default PreviewView;