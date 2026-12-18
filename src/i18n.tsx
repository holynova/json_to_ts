import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "zh" | "en";

const translations = {
  zh: {
    pageTitle: "小桑作品集",
    heading: "JS 转 TS",
    input: "输入",
    clear: "清空",
    copyJson: "复制JSON",
    mockData: "mock数据",
    downloadGenerator: "下载生成器代码",
    invalidJson: "输入有错误, 请修改",
    copy: "复制",
    copied: "复制成功",
    download: "下载",
    file: "文件",
    regenerate: "重新生成",
    openMenu: "打开菜单",
    tools: {
      ts: "⚡ JS转TS",
      combination: "🔄 排列组合",
      json: "📝 JSON格式",
      timer: "⏰ 火锅计时",
      namer: "📚 古诗起名",
      holiday: "📅 节假日",
      salary: "💰 倒推工资",
    },
  },
  en: {
    pageTitle: "JSON to TypeScript Converter",
    heading: "JSON to TypeScript",
    input: "Input",
    clear: "Clear",
    copyJson: "Copy JSON",
    mockData: "Mock Data",
    downloadGenerator: "Download Generator Code",
    invalidJson: "Invalid JSON, please fix it",
    copy: "Copy",
    copied: "Copied",
    download: "Download",
    file: "file",
    regenerate: "Regenerate",
    openMenu: "Open menu",
    tools: {
      ts: "⚡ JSON to TS",
      combination: "🔄 Permutations",
      json: "📝 JSON Formatter",
      timer: "⏰ Hotpot Timer",
      namer: "📚 Poem Namer",
      holiday: "📅 Holidays",
      salary: "💰 Salary Calculator",
    },
  },
};

export type Translations = typeof translations.zh;

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LangContext = createContext<LangContextValue>({
  lang: "zh",
  setLang: () => {},
  t: translations.zh,
});

const STORAGE_KEY = "lang";

function detectLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch (e) {
    // localStorage unavailable, fall through to browser language
  }
  const nav = (navigator.language || "").toLowerCase();
  return nav.startsWith("zh") ? "zh" : "en";
}

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Lang>(detectLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = translations[lang].pageTitle;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => useContext(LangContext);
