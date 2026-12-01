export const TELEGRAM_URL = "https://t.me/s/hodawellnessgroup";

export function TelegramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.94 4.3a1.2 1.2 0 0 0-1.62-1.06L2.9 10.06c-1.05.41-1.03 1.9.03 2.27l4.43 1.55 1.7 5.4c.27.86 1.37 1.1 1.98.43l2.47-2.7 4.37 3.2c.73.53 1.76.13 1.95-.75L21.94 4.3ZM9.4 13.6l7.98-5.53c.2-.14.42.13.25.3l-6.53 6.2a1.3 1.3 0 0 0-.38.75l-.32 2.27-.99-3.13a.75.75 0 0 1-.01-.86Z" />
    </svg>
  );
}
