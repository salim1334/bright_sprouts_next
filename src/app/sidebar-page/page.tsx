import type { Metadata } from 'next';
import HeaderFooter from '@/components/shares/header-footer';

export const metadata: Metadata = {
  title: 'Sidebar Page',
  description: 'Sidebar layout page for Bright Sprouts Learning.',
  robots: { index: false, follow: false },
};

export default function SidebarPage() {
  return (
    <HeaderFooter>
      <div className="pt-20">
        <section className="page-header">
          <div className="container">
            <h1>Sidebar Page</h1>
            <p>Template sidebar page — coming soon.</p>
          </div>
        </section>
      </div>
    </HeaderFooter>
  );
}
