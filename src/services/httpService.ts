import apiClient from "./apiClient";

const createHttpService = (endpoint: string) => {
  const getAll = <T>(params?: object) => {
    const controller = new AbortController();
    const request = apiClient.get<T>(endpoint, {
      signal: controller.signal,
      params,
    });

    return {
      request,
      cancel: () => controller.abort(),
    };
  };
  return {
    getAll,
  };
};

export default createHttpService;
