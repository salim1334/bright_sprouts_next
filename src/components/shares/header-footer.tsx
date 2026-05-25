'use client';

import React from 'react';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import type { SiteContent } from '@/types/site-content';
import { DEFAULT_SITE_CONTENT } from '@/lib/content/default-content';

interface HeaderFooterProps {
  children: React.ReactNode;
  footer?: SiteContent['footer'];
}

function HeaderFooter({ children, footer = DEFAULT_SITE_CONTENT.footer }: HeaderFooterProps) {
  return (
    <>
      <Header />
      {children}
      <Footer content={footer} />
    </>
  );
}

export default HeaderFooter;
