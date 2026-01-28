declare module 'lenis' {
  export default class Lenis {
    constructor(options?: any);
    on(event: string, callback: (args: any) => void): void;
    raf(time: number): void;
    destroy(): void;
    start(): void;
    stop(): void;
    scrollTo(target: any, options?: any): void;
  }
}
