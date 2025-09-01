import React, { useState } from "react";

function LinguaMate() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [lang, setLang] = useState("es");
  const [word, setWord] = useState("");
  const [definition, setDefinition] = useState(null);
  const [error, setError] = useState("");
  const [detectedLang, setDetectedLang] = useState("");

  // ✅ Translation using MyMemory API
  const handleTranslate = async () => {
    setError("");
    setTranslated("");
    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          text
        )}&langpair=en|${lang}`
      );

      if (!res.ok) throw new Error("Translation API error");
      const data = await res.json();
      setTranslated(data.responseData.translatedText);
    } catch (err) {
      console.error(err);
      setError("⚠️ Failed to fetch translation. Please try again.");
    }
  };

  // ✅ Fixed Language Detection
  const handleDetectLanguage = async () => {
    setError("");
    setDetectedLang("");
    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          text
        )}&langpair=auto|en`
      );

      if (!res.ok) throw new Error("Detection API error");
      const data = await res.json();

      // ✅ Correct property
      const detected = data?.responseData?.detectedSourceLanguage || "Unknown";
      setDetectedLang(`Detected Language: ${detected.toUpperCase()}`);
    } catch (err) {
      console.error(err);
      setError("⚠️ Failed to detect language.");
    }
  };

  // ✅ Dictionary function
  const handleDictionary = async () => {
    setError("");
    setDefinition(null);
    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );
      if (!res.ok) throw new Error("Dictionary API error");
      const data = await res.json();
      setDefinition(data[0]); // take first result
    } catch (err) {
      console.error(err);
      setError("⚠️ Word not found in dictionary.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6">🌍 LinguaMate</h1>

      {error && (
        <div className="mb-4 p-3 bg-red-500 text-white rounded-lg shadow">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
        {/* Translator Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-semibold mb-3">Translator</h2>
          <textarea
            className="w-full p-3 rounded-lg text-black"
            rows="4"
            placeholder="Type text..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="flex flex-wrap gap-2 mt-3">
            <select
              className="text-black p-2 rounded"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
            >
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="hi">Hindi</option>
              <option value="de">German</option>
              <option value="it">Italian</option>
              <option value="pt">Portuguese</option>
              <option value="ru">Russian</option>
              <option value="zh">Chinese (Simplified)</option>
              <option value="ja">Japanese</option>
              <option value="ko">Korean</option>
              <option value="ar">Arabic</option>
              <option value="tr">Turkish</option>
              <option value="nl">Dutch</option>
              <option value="pl">Polish</option>
              <option value="sv">Swedish</option>
              <option value="uk">Ukrainian</option>
              <option value="ro">Romanian</option>
              <option value="cs">Czech</option>
              <option value="el">Greek</option>
              <option value="he">Hebrew</option>
            </select>
            <button
              onClick={handleTranslate}
              className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Translate
            </button>
            <button
              onClick={handleDetectLanguage}
              className="bg-yellow-500 px-4 py-2 rounded-lg hover:bg-yellow-600"
            >
              Detect Language
            </button>
          </div>
          {detectedLang && (
            <div className="mt-3 p-2 bg-white/20 rounded">
              <p>{detectedLang}</p>
            </div>
          )}
          {translated && (
            <div className="mt-4 p-3 bg-white/20 rounded">
              <h3 className="font-semibold">Result:</h3>
              <p>{translated}</p>
            </div>
          )}
        </div>

        {/* Dictionary Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-semibold mb-3">Dictionary</h2>
          <input
            className="w-full p-3 rounded-lg text-black"
            placeholder="Enter a word (English)"
            value={word}
            onChange={(e) => setWord(e.target.value)}
          />
          <button
            onClick={handleDictionary}
            className="mt-3 bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600"
          >
            Search
          </button>
          {definition && (
            <div className="mt-4 p-3 bg-white/20 rounded text-sm">
              <h3 className="font-semibold">Meaning:</h3>
              <p>{definition.meanings[0].definitions[0].definition}</p>
              <h3 className="font-semibold mt-2">Example:</h3>
              <p>{definition.meanings[0].definitions[0].example || "N/A"}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LinguaMate;
