"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { ChangeEvent, useRef, useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { IoSearchOutline, IoClose } from "react-icons/io5";

export const SearchBar = () => {
  // ПОДУМАТИ ЯК ПРИБРАТИ USEREF ЧЕРЕЗ ІНШИЙ СТИЛЬ ІКОНКИ ПОШУКУ

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const initialQuery = searchParams.get("query") || "";
  const [query, setQuery] = useState(initialQuery);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    debouncedUpdateQuery(value);
  };

  const debouncedUpdateQuery = useDebouncedCallback((value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("query", value);
    } else {
      params.delete("query");
    }
    replace(`${pathname}?${params.toString()}`);
  }, 500);

  const handleClear = () => {
    setQuery("");
    replace(pathname);
  };

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="relative w-full group">
      <input
        type="text"
        name="searchBar"
        ref={inputRef}
        value={query}
        onChange={handleChange}
        className="bg-surface outline-none border border-border rounded-xl w-full px-4 py-3 shadow-(--shadow-custom) transition-shadow duration-300 cursor-pointer lg:group-hover:border-hover lg:group-hover:ring-4 lg:group-hover:ring-hover focus:border-hover focus:ring-4 focus:ring-hover"
        placeholder="Search for a TV series..."
      />

      {query ? (
        <IoClose className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer" onClick={handleClear} />
      ) : (
        <IoSearchOutline className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer" onClick={focusInput} />
      )}
    </div>
  );
};
