import type { SerializedError } from "@reduxjs/toolkit";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export const getErrorMessage = (
  error: FetchBaseQueryError | SerializedError | undefined,
): string => {
  if (!error) return "";

  if ("status" in error) {
    if (error.status === "FETCH_ERROR") {
      return "Нет соединения с сервером. Проверьте подключение к интернету.";
    }
    if (error.status === 401) {
      return "Неверный API-ключ. Проверьте VITE_OMDB_API_KEY в файле .env.";
    }
    if (typeof error.status === "number" && error.status >= 500) {
      return "Сервер OMDb временно недоступен. Попробуйте позже.";
    }
    return "Не удалось загрузить данные. Попробуйте ещё раз.";
  }

  return error.message || "Произошла неизвестная ошибка.";
};
