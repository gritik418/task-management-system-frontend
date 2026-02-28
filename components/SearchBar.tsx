"use client";

import { Search } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
  setQuery: (query: string) => void;
  query: string;
}

const SearchBar = ({ setQuery, query }: SearchBarProps) => {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative group w-full max-w-md">
      <div
        className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 z-10 ${focused ? "text-primary" : "text-neutral-500"}`}
      >
        <Search size={18} strokeWidth={focused ? 2.5 : 2} />
      </div>

      <input
        id="main-search"
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Search tasks..."
        className={`
          w-full pl-12 pr-16 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-sm text-white 
          placeholder:text-neutral-400 transition-all duration-500 outline-none
          ${focused ? "bg-white/10 border-primary/50 shadow-[0_0_20px_rgba(99,102,241,0.15)] ring-1 ring-primary/20" : "hover:bg-white/[0.07] hover:border-white/20"}
        `}
      />

      {focused && (
        <div className="absolute inset-0 -z-10 bg-primary/20 blur-2xl rounded-2xl animate-pulse duration-3000" />
      )}
    </div>
  );
};

export default SearchBar;
