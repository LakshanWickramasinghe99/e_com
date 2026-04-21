export default function Spinner({ size = "md" }) {
  const s = size === "sm" ? "w-5 h-5" : "w-8 h-8";
  return <div className={`${s} border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto my-6`} />;
}