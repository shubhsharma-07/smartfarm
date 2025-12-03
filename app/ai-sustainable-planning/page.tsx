'use client'

import React, { useState } from "react";

const steps = [
  "Location",
  "Crop Type",
  "Soil Info",
  "Review & Submit"
];

export default function AISustainablePlanningPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    location: "",
    crop: "",
    soil: ""
  });
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setAdvice(null);
    try {
      const res = await fetch("/api/planning", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      setAdvice(data.advice);
    } catch (err) {
      setError("Failed to get advice. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">🧠 AI Sustainable Planning</h1>
      <p className="text-gray-600 mb-8">Plan your farm sustainably with AI-generated best practices and recommendations.</p>
      <div className="flex items-center mb-8">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div className={`flex items-center ${i === step ? 'font-bold text-green-700' : 'text-gray-400'}`}>{s}</div>
            {i < steps.length - 1 && <div className="mx-2 w-6 h-1 bg-gray-200 rounded" />}
          </React.Fragment>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-6">
        {step === 0 && (
          <div>
            <label className="block mb-2 font-medium">Farm Location</label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
              placeholder="e.g. Punjab, India"
            />
          </div>
        )}
        {step === 1 && (
          <div>
            <label className="block mb-2 font-medium">Crop Type</label>
            <select
              name="crop"
              value={form.crop}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            >
              <option value="">Select crop</option>
              <option value="Wheat">Wheat</option>
              <option value="Rice">Rice</option>
              <option value="Corn">Corn</option>
              <option value="Soybean">Soybean</option>
              <option value="Tomato">Tomato</option>
              <option value="Other">Other</option>
            </select>
          </div>
        )}
        {step === 2 && (
          <div>
            <label className="block mb-2 font-medium">Soil Info</label>
            <input
              type="text"
              name="soil"
              value={form.soil}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
              placeholder="e.g. Loamy, pH 6.5"
            />
          </div>
        )}
        {step === 3 && (
          <div>
            <div className="mb-4">
              <div className="font-medium">Review your input:</div>
              <ul className="list-disc ml-6 mt-2 text-gray-700">
                <li><b>Location:</b> {form.location}</li>
                <li><b>Crop Type:</b> {form.crop}</li>
                <li><b>Soil Info:</b> {form.soil}</li>
              </ul>
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Generating Advice..." : "Get AI Best Practices"}
            </button>
            {error && <div className="text-red-500 mt-2">{error}</div>}
          </div>
        )}
        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={prev}
            className="px-4 py-2 rounded bg-gray-100 text-gray-700 font-medium disabled:opacity-50"
            disabled={step === 0 || loading}
          >
            Back
          </button>
          {step < steps.length - 1 && (
            <button
              type="button"
              onClick={next}
              className="px-4 py-2 rounded bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-50"
              disabled={
                (step === 0 && !form.location) ||
                (step === 1 && !form.crop) ||
                (step === 2 && !form.soil) ||
                loading
              }
            >
              Next
            </button>
          )}
        </div>
      </form>
      {advice && (
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-2 text-green-700">🌱 AI Best Practices & Recommendations</h2>
          <div className="text-gray-800 whitespace-pre-line">{advice}</div>
        </div>
      )}
    </main>
  );
} 