import { fieldStyle } from "./frame"

export const SHIPPING_FIELDS: [string, string, boolean][] = [
  ["firstName", "First name", true], ["lastName", "Last name", true], ["email", "Email", true], ["phone", "Phone", false],
  ["address1", "Address", true], ["address2", "Apartment, suite", false], ["city", "City", true],
  ["region", "Province or state", true], ["zip", "Postal code", true], ["country", "Country code (CA, US…)", true],
]

export const missingShipping = (s: Record<string, string>) => SHIPPING_FIELDS.some(([k, , required]) => required && !s[k]?.trim())

export function ShippingFields({ value, onChange }: { value: Record<string, string>; onChange: (v: Record<string, string>) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {SHIPPING_FIELDS.map(([k, label, required]) => (
        <label key={k} className={k === "address1" || k === "email" ? "col-span-2" : ""}>
          {label}
          {required ? "" : " (optional)"}
          <input
            style={fieldStyle}
            value={value[k] ?? ""}
            onChange={(e) => onChange({ ...value, [k]: e.target.value })}
            autoComplete={k === "address1" ? "address-line1" : k === "zip" ? "postal-code" : k}
          />
        </label>
      ))}
    </div>
  )
}
