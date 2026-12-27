/** Same keys as the English source, any text: a missing or extra key is a type error */
export type TranslationOfType<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : TranslationOfType<T[K]>;
};
