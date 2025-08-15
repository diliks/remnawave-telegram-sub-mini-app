import type { PropsWithChildren } from 'react';
import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import Script from "next/script";

import { Root } from '@/components/Root/Root';
import { I18nProvider } from '@/core/i18n/provider';

import './_assets/globals.css';

export const metadata: Metadata = {
    title: 'Subscription Mini App',
    description: 'Subscription Mini App',
};

export default async function RootLayout({ children }: PropsWithChildren) {
    const locale = await getLocale();

    return (
        <html lang={locale}>
        <head>
            <Script id="telegram-proxy-init" strategy="beforeInteractive">
                {`
            (function() {
              if (typeof window !== 'undefined' && !window.TelegramGameProxy) {
                window.TelegramGameProxy = {
                  receiveEvent: function(eventType, eventData) {
                    console.log('TelegramGameProxy.receiveEvent:', eventType, eventData);
                  },
                  postEvent: function(eventType, eventData) {
                    console.log('TelegramGameProxy.postEvent:', eventType, eventData);
                  },
                  _initialized: true
                };
                console.log('TelegramGameProxy initialized inline');
              }
            })();
          `}
            </Script>
        </head>
        <body>
        {/* Внешний скрипт без event handlers */}
        <Script
            src="/telegram-proxy.js"
            strategy="beforeInteractive"
        />

        <I18nProvider>
            <Root>
                {children}
            </Root>
        </I18nProvider>
        </body>
        </html>
    );
}