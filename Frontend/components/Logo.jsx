import { Link } from "react-router-dom"

// Brand naam yahan ek hi jagah change karo -> sab jagah update ho jayega
const BRAND = "Farmly"

/**
 * Reusable Logo
 * variant:
 *   "responsive" (default) -> icon hamesha, naam sirf bade screen pe (sm+)
 *   "full"                 -> icon + naam hamesha
 *   "icon"                 -> sirf icon
 */
const Logo = ({ variant = "responsive", to = "/", className = "" }) => {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2 font-medium ${className}`}
    >
      {/* Icon (shopping bag) */}
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-blue-600 text-white shadow-sm">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      </span>

      {/* Brand naam */}
      {variant !== "icon" && (
        <span
          className={`text-xl font-bold tracking-tight text-gray-900 ${
            variant === "responsive" ? "hidden sm:inline" : ""
          }`}
        >
          {BRAND}
        </span>
      )}
    </Link>
  )
}

export default Logo
