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
export declare const en: SillarMessages;
interface LocaleValue {
    locale?: string;
    messages: SillarMessages;
}
export interface LocaleProviderProps {
    /** BCP 47 tag used to format dates and numbers, such as `es-DO`. */
    locale?: string;
    /** A language from `sillar-ui/locales`, or only the sentences to replace. */
    messages?: Partial<SillarMessages>;
    children: React.ReactNode;
}
/** Translates the default text of every component below it. A prop on the component always wins. */
export declare function LocaleProvider({ locale, messages, children }: LocaleProviderProps): React.JSX.Element;
export declare function useLocale(): LocaleValue;
export {};
//# sourceMappingURL=locale.d.ts.map