
export {};

declare global {
  interface Window {
    pyscript: {
      run: (code: string) => Promise<any>;
    };
  }
}
