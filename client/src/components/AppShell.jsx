// Shared responsive column shell for the public flow.
// Keeps a single canonical phone-style column width across every public
// page, centered on tablet/desktop with a neutral surrounding background,
// and full-bleed on phones.
export default function AppShell({ children, className = "", ...rest }) {
  return (
    <div className="min-h-screen bg-gray-200">
      <div
        className={`mx-auto min-h-screen w-full max-w-md bg-background relative overflow-x-hidden sm:shadow-xl ${className}`}
        {...rest}
      >
        {children}
      </div>
    </div>
  );
}
