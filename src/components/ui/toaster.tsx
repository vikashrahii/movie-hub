"use client";

import * as React from "react";
import { Check, X as CloseIcon, AlertTriangle, Info } from "lucide-react";

import { useToast } from "./use-toast";
import { Toast, ToastTitle, ToastDescription, ToastClose } from "./toast";

const TOAST_LIMIT = 3;
const TOAST_REMOVE_DELAY = 1000000;

export function Toaster() {
  const { toasts } = useToast();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed top-0 z-[100] flex w-full flex-col items-center space-y-2 p-4 sm:right-0 sm:top-0 sm:items-end sm:p-4">
      {toasts.map((toast) => {
        const { id, title, description, type } = toast;

        const iconMap = {
          success: <Check className="h-5 w-5 text-green-500" />,
          error: <AlertTriangle className="h-5 w-5 text-red-500" />,
          warning: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
          info: <Info className="h-5 w-5 text-blue-500" />,
        };

        const bgColorMap = {
          success: "bg-green-50 dark:bg-green-900/20",
          error: "bg-red-50 dark:bg-red-900/20",
          warning: "bg-yellow-50 dark:bg-yellow-900/20",
          info: "bg-blue-50 dark:bg-blue-900/20",
        };

        const borderColorMap = {
          success: "border-green-200 dark:border-green-800",
          error: "border-red-200 dark:border-red-800",
          warning: "border-yellow-200 dark:border-yellow-800",
          info: "border-blue-200 dark:border-blue-800",
        };

        return (
          <Toast
            key={id}
            className={`${bgColorMap[type]} ${borderColorMap[type]} shadow-lg`}
          >
            <div className="flex items-start space-x-3">
              <div className="mt-0.5">{iconMap[type]}</div>
              <div className="flex-1 space-y-1">
                {title && (
                  <ToastTitle className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {title}
                  </ToastTitle>
                )}
                {description && (
                  <ToastDescription className="text-sm text-gray-700 dark:text-gray-300">
                    {description}
                  </ToastDescription>
                )}
              </div>
              <ToastClose className="text-gray-400 hover:text-gray-900 dark:text-gray-500 dark:hover:text-gray-100" />
            </div>
          </Toast>
        );
      })}
    </div>
  );
}
