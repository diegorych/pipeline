
interface CalNamespace {
  (command: string, ...args: any[]): void;
  ns: {
    [key: string]: {
      (command: string, options: any): void;
    };
  };
  loaded?: boolean;
}

interface Window {
  Cal?: CalNamespace;
}
