import type { Metadata } from 'next';
import HeaderFooter from '@/components/shares/header-footer';

export const metadata: Metadata = {
  title: 'Calendar',
  description: 'Events and activities calendar at Bright Sprouts Learning.',
  robots: { index: false, follow: false },
};

export default function CalendarPage() {
  return (
    <HeaderFooter>
      <div className="pt-20">
        <section className="page-header">
          <div className="container">
            <h1>Calendar</h1>
          </div>
        </section>
        <section className="py-20">
          <div className="container">
            <div id="calendar">
              <p className="text-center">Calendar coming soon.</p>
            </div>
          </div>
        </section>
      </div>
    </HeaderFooter>
  );
}
