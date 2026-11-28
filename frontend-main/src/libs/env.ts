type RuntimeEnv = {
  VITE_BASE_URL?: string;
  VITE_URL_STORE?: string;
};

declare global {
  interface Window {
    __ENV__?: RuntimeEnv;
  }
}

const runtimeEnv = window.__ENV__ ?? {};

export const env = {
  baseUrl: runtimeEnv.VITE_BASE_URL || import.meta.env.VITE_BASE_URL,
  urlStore: runtimeEnv.VITE_URL_STORE || import.meta.env.VITE_URL_STORE,
};
