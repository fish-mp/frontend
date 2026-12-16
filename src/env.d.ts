interface ImportMeta {
  readonly env: ImportMetaEnv;
}
interface ImportMetaEnv {
  readonly VITE_YMAPS_API_KEY: string;
  readonly VITE_BACKEND_URL: string
  readonly VITE_SITE?: 'university' | 'aquarium';
  readonly VITE_GENESIS_API_ORIGIN?: string;
}
