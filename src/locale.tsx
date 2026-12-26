import * as React from 'react';

/** Every sentence Sillar UI writes or announces by itself. */
export interface SillarMessages {
  breadcrumb: string;
  cancel: string;
  characters: (used: number, max: number) => string;
  confirm: string;
  copy: string;
  createOption: (query: string) => string;
  dismissNotification: string;
  download: string;
  exportPdf: string;
  formProblem: string;
  loading: string;
  loadingOptions: string;
  next: string;
  nextMonth: string;
  noOptions: string;
  optionsAvailable: (count: number) => string;
  page: (page: number) => string;
  pagination: string;
  previous: string;
  previousMonth: string;
  primaryNavigation: string;
  print: string;
  searchOptions: string;
  selectOption: string;
  share: string;
  tryAgain: string;
}

/** Built-in English. The other languages live in `sillar-ui/locales`, so they only weigh when used. */
export const en: SillarMessages = {
  breadcrumb: 'Breadcrumb',
  cancel: 'Cancel',
  characters: (used, max) => `${used} of ${max} characters`,
  confirm: 'Confirm',
  copy: 'Copy',
  createOption: (query) => `Create “${query}”`,
  dismissNotification: 'Dismiss notification',
  download: 'Download',
  exportPdf: 'Export PDF',
  formProblem: 'There is a problem',
  loading: 'Loading',
  loadingOptions: 'Loading options',
  next: 'Next',
  nextMonth: 'Next month',
  noOptions: 'No options found',
  optionsAvailable: (count) => `${count} ${count === 1 ? 'option' : 'options'} available`,
  page: (page) => `Page ${page}`,
  pagination: 'Pagination',
  previous: 'Previous',
  previousMonth: 'Previous month',
  primaryNavigation: 'Primary navigation',
  print: 'Print',
  searchOptions: 'Search options',
  selectOption: 'Select an option',
  share: 'Share',
  tryAgain: 'Try again',
};

interface LocaleValue { locale?: string; messages: SillarMessages }
const LocaleContext = React.createContext<LocaleValue>({ messages: en });

export interface LocaleProviderProps {
  /** BCP 47 tag used to format dates and numbers, such as `es-DO`. */
  locale?: string;
  /** A language from `sillar-ui/locales`, or only the sentences to replace. */
  messages?: Partial<SillarMessages>;
  children: React.ReactNode;
}

/** Translates the default text of every component below it. A prop on the component always wins. */
export function LocaleProvider({ locale, messages, children }: LocaleProviderProps) {
  const parent = React.useContext(LocaleContext);
  const value = React.useMemo(
    () => ({ locale: locale ?? parent.locale, messages: { ...parent.messages, ...messages } }),
    [locale, messages, parent],
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return React.useContext(LocaleContext);
}
