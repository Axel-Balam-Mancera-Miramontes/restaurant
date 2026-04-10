// Shims de tipos para editar sin instalar dependencias.
// No representan las definiciones reales de React / React Native.

declare module 'react' {
  const React: any;
  export default React;
  export function useState<S = any>(initial: S | (() => S)): [S, (s: S | ((prev: S) => S)) => void];
  export function useMemo<T = any>(factory: () => T, deps?: any[]): T;
  export function useEffect(effect: () => any, deps?: any[]): void;
  export function useReducer<R extends (state: any, action: any) => any, S = any>(
    reducer: R,
    initialArg?: any,
    init?: (arg: any) => S
  ): [S, (action: any) => void];
  export function createContext<T = any>(defaultValue?: T): any;
  export function useContext<T = any>(ctx: any): T;
  export type FC<P = any> = (props: P) => any;
  export type ReactNode = any;
}

// Namespace para soportar anotaciones React.FC, React.ReactNode, etc.
declare namespace React {
  type FC<P = any> = (props: P) => any;
  type ReactNode = any;
}

declare module 'react-native' {
  export const AppRegistry: any;
  export const View: any;
  export const Text: any;
  export const StyleSheet: any;
  export const Pressable: any;
  export const Image: any;
  export const SafeAreaView: any;
  export const StatusBar: any;
  export const FlatList: any;
  export const ScrollView: any;
  export const Alert: any;
  export const TextInput: any;
}

declare namespace JSX {
  // Definimos Element para evitar errores al referenciar JSX.Element
  interface Element {}
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

declare module 'react/jsx-runtime' {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}
