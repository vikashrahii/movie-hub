"use client";

import { useSearch } from "@/contexts/search-context";
import { MediaType } from "@/types/omdb";
import { Listbox, Transition } from "@headlessui/react";
import { Fragment, useCallback, useEffect, useState } from "react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { cn } from "@/lib/utils";

const typeOptions = [
  { id: "all", name: "All Types" },
  { id: "movie", name: "Movies" },
  { id: "series", name: "TV Shows" },
  { id: "episode", name: "Episodes" },
];

// Generate years from 1900 to current year + 5
const currentYear = new Date().getFullYear();
const yearOptions = Array.from(
  { length: currentYear + 5 - 1900 },
  (_, i) => (currentYear + 5 - i).toString()
);

export function SearchFilters() {
  const { type, year, setType, setYear, search, query } = useSearch();
  const [selectedType, setSelectedType] = useState(
    typeOptions.find((t) => t.id === type) || typeOptions[0]
  );
  const [selectedYear, setSelectedYear] = useState<string | undefined>(year);

  // Update local state when context changes (e.g., from URL)
  useEffect(() => {
    setSelectedType(
      typeOptions.find((t) => t.id === type) || typeOptions[0]
    );
    setSelectedYear(year);
  }, [type, year]);

  // Apply filters when they change
  const applyFilters = useCallback(() => {
    search({
      s: query,
      type: selectedType.id as MediaType,
      y: selectedYear,
      page: 1, // Reset to first page when filters change
    });
  }, [selectedType, selectedYear, search]);

  // Debounce filter changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (type !== selectedType.id || year !== selectedYear) {
        applyFilters();
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [selectedType, selectedYear, type, year, applyFilters]);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 w-full">
      <div className="flex flex-row gap-4 w-full sm:w-auto">
        <div className="w-full sm:w-auto">
        <Listbox
          value={selectedType}
          onChange={(value) => setSelectedType(value)}
        >
          {({ open }) => (
            <div className="relative">
              <Listbox.Button className="relative w-full cursor-default rounded-md bg-white py-2 pl-3 pr-10 text-left text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:text-white dark:ring-gray-700 dark:focus:ring-indigo-500">
                <span className="block truncate">{selectedType.name}</span>
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                  <ChevronUpDownIcon
                    className="h-5 w-5 text-gray-400"
                    aria-hidden="true"
                  />
                </span>
              </Listbox.Button>
              <Transition
                show={open}
                as={Fragment}
                leave="transition ease-in duration-100"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm dark:bg-gray-800">
                  {typeOptions.map((option) => (
                    <Listbox.Option
                      key={option.id}
                      className={({ active }) =>
                        cn(
                          active
                            ? "bg-indigo-600 text-white"
                            : "text-gray-900 dark:text-gray-100",
                          "relative cursor-default select-none py-2 pl-3 pr-9"
                        )
                      }
                      value={option}
                    >
                      {({ selected, active }) => (
                        <>
                          <span
                            className={cn(
                              selected ? "font-semibold" : "font-normal",
                              "block truncate"
                            )}
                          >
                            {option.name}
                          </span>
                          {selected ? (
                            <span
                              className={cn(
                                active ? "text-white" : "text-indigo-600",
                                "absolute inset-y-0 right-0 flex items-center pr-4"
                              )}
                            >
                              <CheckIcon
                                className="h-5 w-5"
                                aria-hidden="true"
                              />
                            </span>
                          ) : null}
                        </>
                      )}
                    </Listbox.Option>
                  ))}
                </Listbox.Options>
              </Transition>
            </div>
          )}
        </Listbox>
      </div>

      <div className="w-full sm:w-auto">
        <Listbox
          value={selectedYear}
          onChange={(value) => setSelectedYear(value)}
        >
          {({ open }) => (
            <div className="relative">
              <Listbox.Button className="relative w-full cursor-default rounded-md bg-white py-2 pl-3 pr-10 text-left text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:text-white dark:ring-gray-700 dark:focus:ring-indigo-500">
                <span className="block truncate">
                  {selectedYear || "All Years"}
                </span>
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                  <ChevronUpDownIcon
                    className="h-5 w-5 text-gray-400"
                    aria-hidden="true"
                  />
                </span>
              </Listbox.Button>
              <Transition
                show={open}
                as={Fragment}
                leave="transition ease-in duration-100"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm dark:bg-gray-800">
                  <Listbox.Option
                    value=""
                    className={({ active }) =>
                      cn(
                        active
                          ? "bg-indigo-600 text-white"
                          : "text-gray-900 dark:text-gray-100",
                        "relative cursor-default select-none py-2 pl-3 pr-9"
                      )
                    }
                  >
                    {({ selected }) => (
                      <>
                        <span
                          className={cn(
                            selected ? "font-semibold" : "font-normal",
                            "block truncate"
                          )}
                        >
                          All Years
                        </span>
                        {selected && (
                          <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-indigo-600 dark:text-indigo-400">
                            <CheckIcon className="h-5 w-5" aria-hidden="true" />
                          </span>
                        )}
                      </>
                    )}
                  </Listbox.Option>
                  {yearOptions.map((year) => (
                    <Listbox.Option
                      key={year}
                      value={year}
                      className={({ active }) =>
                        cn(
                          active
                            ? "bg-indigo-600 text-white"
                            : "text-gray-900 dark:text-gray-100",
                          "relative cursor-default select-none py-2 pl-3 pr-9"
                        )
                      }
                    >
                      {({ selected }) => (
                        <>
                          <span
                            className={cn(
                              selected ? "font-semibold" : "font-normal",
                              "block truncate"
                            )}
                          >
                            {year}
                          </span>
                          {selected && (
                            <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-indigo-600 dark:text-indigo-400">
                              <CheckIcon
                                className="h-5 w-5"
                                aria-hidden="true"
                              />
                            </span>
                          )}
                        </>
                      )}
                    </Listbox.Option>
                  ))}
                </Listbox.Options>
              </Transition>
            </div>
          )}
        </Listbox>
      </div>
    </div>
    </div>
  );
}
