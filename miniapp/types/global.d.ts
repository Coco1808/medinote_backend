declare namespace NodeJS {
  interface ProcessEnv {
    TARO_ENV: 'weapp' | 'h5' | 'rn';
    TARO_APP_API: string;
  }
}
