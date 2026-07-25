// Declarações ambiente para imports de CSS (resolvidos pelo Metro em runtime).
// Mantém o `tsc` satisfeito antes do Expo gerar `expo-env.d.ts`.

declare module '*.css';

declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
