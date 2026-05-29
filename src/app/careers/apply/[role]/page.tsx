"use client";

import { useState, use, useRef } from "react";

export default function JobApplyPage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = use(params);

  const formattedRole = role
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c: string) => c.toUpperCase());

  // ── FORM STATE ──
  const [form, setForm] = useState({
    firstName: "", lastName: "",
    place: "", email: "",
    cvLink: "", linkedIn: "",
    otherSite: "", comments: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // ── MODAL STATE ──
  const [showSuccess, setShowSuccess] = useState(false);
  const [showReceived, setShowReceived] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [uploadDone, setUploadDone] = useState(false);
  const [showResumeError, setShowResumeError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── HELPERS ──
  const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const isValidUrl = (v: string) => {
    try { new URL(v); return true; } catch { return false; }
  };

  const validate = (data: typeof form) => {
    const e: Record<string, string> = {};
    if (!data.firstName.trim())        e.firstName  = "First name is required.";
    if (!data.lastName.trim())         e.lastName   = "Last name is required.";
    if (!data.place.trim())            e.place      = "Place is required.";
    if (!data.email.trim())            e.email      = "Email is required.";
    else if (!isValidEmail(data.email)) e.email     = "Enter a valid email address.";
    if (!data.cvLink.trim())           e.cvLink     = "CV/Resume link is required.";
    else if (!isValidUrl(data.cvLink)) e.cvLink     = "Enter a valid URL (e.g. https://drive.google.com/...).";
    if (data.linkedIn && !isValidUrl(data.linkedIn)) e.linkedIn = "Enter a valid LinkedIn URL.";
    if (data.otherSite && !isValidUrl(data.otherSite)) e.otherSite = "Enter a valid URL.";
    return e;
  };

  const handleChange = (field: string, value: string) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      const e = validate(updated);
      setErrors(prev => ({ ...prev, [field]: e[field] || "" }));
    }
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const e = validate(form);
    setErrors(prev => ({ ...prev, [field]: e[field] || "" }));
  };

  const handleSubmit = () => {
    const allTouched = Object.fromEntries(Object.keys(form).map(k => [k, true]));
    setTouched(allTouched);
    const e = validate(form);
    setErrors(e);

    if (!uploadDone) {
      setShowResumeError(true);
    } else {
      setShowResumeError(false);
    }

    if (Object.keys(e).length === 0 && uploadDone) {
      setShowSuccess(true);
      setTimeout(() => setShowReceived(true), 1500);
    }
  };

  const handleFileChange = (file: File | null) => {
    setUploadError("");
    if (!file) return;
    const allowed = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowed.includes(file.type)) {
      setUploadError("Only PDF or DOCX files are accepted.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("File must be under 10MB.");
      return;
    }
    setUploadedFile(file);
  };

  const inputClass = (field: string) =>
    `border-b bg-transparent outline-none text-sm py-2 transition-colors w-full text-black ${
      errors[field] ? "border-red-400 focus:border-red-500" : "border-gray-300 focus:border-[#b6f04a]"
    }`;

  return (
    <section className="min-h-screen bg-[#f0f0f0] flex flex-col">

      {/* ── GREEN HEADER BANNER ── */}
      <div className="w-full bg-[#b6f04a] pt-10 pb-24 px-8 text-center relative overflow-hidden">
        <div className="absolute top-1/2 -translate-y-1/2 -left-12 w-36 h-36 bg-white/25 rounded-full" />
        <div className="absolute top-1/2 -translate-y-1/2 left-4 w-16 h-16 bg-white/20 rounded-full" />
        <div className="absolute top-1/2 -translate-y-1/2 -right-8 w-20 h-20 bg-white/20 rounded-full" />
        <div className="absolute top-1/2 -translate-y-1/2 right-16 w-8 h-8 bg-white/15 rounded-full" />
        <button
          onClick={() => history.back()}
          className="absolute top-5 left-6 text-black text-2xl font-bold hover:opacity-60 transition-opacity leading-none"
          aria-label="Go back"
        >
          ‹
        </button>
        <h1 className="text-3xl font-extrabold text-black tracking-tight">Job Application</h1>
        <p className="text-sm mt-1.5 text-black font-semibold">({formattedRole})</p>
      </div>

      {/* ── WHITE FORM CARD ── */}
      <div className="w-full flex justify-center px-4 -mt-12 pb-16 relative z-10">
        <div className="w-full max-w-3xl bg-white rounded-3xl shadow-lg px-8 sm:px-12 py-10">

          <h2 className="text-lg font-bold text-black mb-8">Apply for This Job</h2>

          {/* Row 1: First Name + Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-7 mb-7">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-bold text-black">First Name *</label>
              <input
                value={form.firstName}
                onChange={e => handleChange("firstName", e.target.value)}
                onBlur={() => handleBlur("firstName")}
                className={inputClass("firstName")}
              />
              {errors.firstName && <p className="text-[11px] text-red-500 mt-0.5">{errors.firstName}</p>}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-bold text-black">Last Name *</label>
              <input
                value={form.lastName}
                onChange={e => handleChange("lastName", e.target.value)}
                onBlur={() => handleBlur("lastName")}
                className={inputClass("lastName")}
              />
              {errors.lastName && <p className="text-[11px] text-red-500 mt-0.5">{errors.lastName}</p>}
            </div>
          </div>

          {/* Row 2: Place + Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-7 mb-7">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-bold text-black">Place *</label>
              <input
                value={form.place}
                onChange={e => handleChange("place", e.target.value)}
                onBlur={() => handleBlur("place")}
                className={inputClass("place")}
              />
              {errors.place && <p className="text-[11px] text-red-500 mt-0.5">{errors.place}</p>}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-bold text-black">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={e => handleChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                className={inputClass("email")}
              />
              {errors.email && <p className="text-[11px] text-red-500 mt-0.5">{errors.email}</p>}
            </div>
          </div>

          {/* Row 3: CV/Resume - full width */}
          <div className="flex flex-col gap-1 mb-7">
            <label className="text-sm font-bold text-black">Link to CV/Resume *</label>
            <input
              value={form.cvLink}
              onChange={e => handleChange("cvLink", e.target.value)}
              onBlur={() => handleBlur("cvLink")}
              placeholder="e.g. https://drive.google.com/your-cv-link"
              className={inputClass("cvLink") + " placeholder:text-gray-400"}
            />
            {errors.cvLink && <p className="text-[11px] text-red-500 mt-0.5">{errors.cvLink}</p>}
          </div>

          {/* Row 4: LinkedIn + Other Website */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-7 mb-7">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-bold text-black">LinkedIn URL</label>
              <input
                value={form.linkedIn}
                onChange={e => handleChange("linkedIn", e.target.value)}
                onBlur={() => handleBlur("linkedIn")}
                placeholder="https://linkedin.com/in/yourprofile"
                className={inputClass("linkedIn") + " placeholder:text-gray-400"}
              />
              {errors.linkedIn && <p className="text-[11px] text-red-500 mt-0.5">{errors.linkedIn}</p>}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-bold text-black">Other Website</label>
              <input
                value={form.otherSite}
                onChange={e => handleChange("otherSite", e.target.value)}
                onBlur={() => handleBlur("otherSite")}
                placeholder="https://yourportfolio.com"
                className={inputClass("otherSite") + " placeholder:text-gray-400"}
              />
              {errors.otherSite && <p className="text-[11px] text-red-500 mt-0.5">{errors.otherSite}</p>}
            </div>
          </div>

          {/* Row 5: Additional Comments */}
          <div className="flex flex-col gap-1 mb-10">
            <label className="text-sm font-bold text-black">Additional Comments</label>
            <input
              value={form.comments}
              onChange={e => handleChange("comments", e.target.value)}
              className="border-b border-gray-300 bg-transparent outline-none text-sm py-2 text-black focus:border-[#b6f04a] transition-colors w-full"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            {/* Resume status badge */}
            {uploadDone ? (
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#3a7a20]">
                <span>✅</span>
                <span>Resume uploaded — {uploadedFile?.name}</span>
                <button
                  onClick={() => { setUploadedFile(null); setUploadDone(false); }}
                  className="ml-auto text-[11px] text-red-400 hover:underline font-medium"
                >
                  Remove
                </button>
              </div>
            ) : (
              showResumeError && (
                <p className="text-[11px] text-amber-600 font-semibold">
                  ⚠️ Please upload your resume before applying.
                </p>
              )
            )}

            <div className="flex items-center gap-5">
              <button
                onClick={handleSubmit}
                className="flex-1 bg-[#b6f04a] text-black text-sm font-bold py-3 rounded-full hover:brightness-105 active:scale-[0.98] cursor-pointer transition-all shadow-sm"
              >
                Apply Now
              </button>
              <button
                onClick={() => setShowUpload(true)}
                className="flex-1 border-2 border-[#b6f04a] text-black text-sm font-bold py-3 rounded-full hover:bg-[#b6f04a]/10 active:scale-[0.98] transition-all"
              >
                {uploadDone ? "Change Resume" : "Upload Resume"}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl overflow-hidden w-[320px] text-center shadow-2xl">
            <div className="p-6">
              <p className="text-lg font-semibold text-gray-900">Thank You!</p>
              <p className="text-xs mt-2 text-gray-600">Your submission has been received successfully.</p>
            </div>
            <div className="bg-[#b6f04a] py-4 text-xs font-medium text-black">
              We'll get back to you soon — until then, keep riding with Chaufy!
            </div>
          </div>
        </div>
      )}

      {/* RECEIVED POPUP */}
      {showReceived && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl overflow-hidden w-[320px] text-center shadow-2xl">
            <div className="p-6">
              <p className="text-lg font-semibold text-gray-900">Application Received!</p>
            </div>
            <div className="bg-[#b6f04a] py-4 text-xs font-medium text-black">
              We'll get in touch once your profile is reviewed.
            </div>
          </div>
        </div>
      )}

      {/* UPLOAD MODAL */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#b6f04a] rounded-2xl p-6 w-[360px] relative shadow-2xl">
            <button
              onClick={() => { setShowUpload(false); setUploadError(""); }}
              className="absolute top-3 right-4 text-black text-lg font-bold hover:opacity-70"
            >
              ✕
            </button>
            <h3 className="font-semibold mb-4 text-black text-base">Upload Your Resume</h3>

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="hidden"
              onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
            />

            {/* Drop Zone */}
            <div
              className="bg-white rounded-xl p-6 text-center border-2 border-dashed border-gray-300 cursor-pointer hover:border-gray-400 transition-colors"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); handleFileChange(e.dataTransfer.files?.[0] ?? null); }}
            >
              {uploadedFile ? (
                <div className="flex flex-col items-center gap-2">
                  <span className="text-2xl">📄</span>
                  <p className="text-sm font-semibold text-gray-800 break-all">{uploadedFile.name}</p>
                  <p className="text-xs text-gray-500">{(uploadedFile.size / 1024).toFixed(1)} KB</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setUploadedFile(null); setUploadDone(false); }}
                    className="text-xs text-red-500 hover:underline mt-1"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <span className="text-3xl">⬆️</span>
                  <p className="text-xs text-gray-600">Drop CV / resume here or click to browse</p>
                  <button
                    className="bg-[#b6f04a] px-5 py-2 rounded-xl text-sm font-semibold hover:brightness-105 transition-all mt-1"
                    onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                  >
                    Select file to upload
                  </button>
                </div>
              )}
            </div>

            {uploadError && (
              <p className="text-[11px] mt-2 text-red-700 font-semibold text-center">{uploadError}</p>
            )}

            <p className="text-[10px] mt-3 text-center text-black/70">
              Accepted formats: PDF, DOCX (Max 10MB)
            </p>

            {uploadedFile && !uploadDone && (
              <button
                onClick={() => { setUploadDone(true); setShowResumeError(false); }}
                className="mt-4 w-full bg-black text-white text-sm font-bold py-2.5 rounded-xl hover:bg-gray-900 transition-all"
              >
                Confirm Upload
              </button>
            )}

            {uploadDone && (
              <div className="mt-4 bg-white rounded-xl py-3 text-center">
                <p className="text-sm font-bold text-gray-900">✅ Resume uploaded!</p>
                <p className="text-xs text-gray-500 mt-0.5">{uploadedFile?.name}</p>
              </div>
            )}
          </div>
        </div>
      )}

    </section>
  );
}