import { MessageCircle, CalendarCheck } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

/** Sticky conversion bar, under 768px only. */
export default function MobileCTABar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-bg-elevated/95 backdrop-blur md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex gap-2 px-4 py-3">
        <button
          type="button"
          onClick={() => openWhatsApp('general')}
          className="btn-solid flex-1 px-3"
        >
          <MessageCircle size={15} aria-hidden="true" />
          WhatsApp
        </button>
        <button
          type="button"
          onClick={() => openWhatsApp('tour')}
          className="btn-ghost flex-1 px-3"
        >
          <CalendarCheck size={15} aria-hidden="true" />
          Book a tour
        </button>
      </div>
    </div>
  );
}
