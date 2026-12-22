export default function InfoBox() {
  return (
    <div className="flex flex-col gap-4 mt-4 ml-6 ">


      <div className="flex items-start gap-3">
        
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-gray-500"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z" />
          <path d="M9 12l2 2 4-4" />
        </svg>

        <div>
          <h3 className="text-sm font-semibold">Sichere Zahlung</h3>
          <p className="text-xs text-gray-500">
            Ihre Daten sind bei uns sicher.
          </p>
        </div>
      </div>


      <div className="flex items-start gap-3">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-gray-500"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 7h12v10H3z" />
          <path d="M15 10h4l2 3v4h-6z" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="18.5" cy="17.5" r="1.5" />
        </svg>

        <div>
          <h3 className="text-sm font-semibold">Schnelle Lieferung</h3>
          <p className="text-xs text-gray-500">
            Frische Produkte direkt zu Ihnen.
          </p>
        </div>
      </div>

      {/* Kundenservice */}
      <div className="flex items-start gap-3">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-gray-500"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a4 4 0 0 1-4 4h-1l-4 3v-3H9a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4z" />
          <path d="M7 8h10" />
          <path d="M7 12h6" />
        </svg>

        <div>
          <h3 className="text-sm font-semibold">Kundenservice</h3>
          <p className="text-xs text-gray-500">
            Wir sind für Sie da.
          </p>
        </div>
      </div>

    </div>
  );
}