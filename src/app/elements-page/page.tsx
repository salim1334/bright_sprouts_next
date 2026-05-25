import type { Metadata } from 'next';
import HeaderFooter from '@/components/shares/header-footer';

export const metadata: Metadata = {
  title: 'Elements',
  description: 'UI elements showcase for Bright Sprouts Learning.',
  robots: { index: false, follow: false },
};

export default function ElementsPage() {
  return (
    <HeaderFooter>
      <div className="pt-20">
        <section className="page-header">
          <div className="container">
            <h1>Elements</h1>
            <p>Template elements page — coming soon.</p>
          </div>
        </section>
      </div>
    </HeaderFooter>
  );
}
