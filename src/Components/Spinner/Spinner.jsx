import "./spinner.css"
export default function TextSpinner() {
  return (
    <div className="spin">
      <div className="flex items-center justify-center">
      <div className="relative flex items-center justify-center border-4 border-t-4 border-gray-200 border-t-blue-500 rounded-full w-25 h-25 animate-spin">
      </div>
        <span className="absolute text-center text-lg font-semibold text-white z-10">
          Loading
        </span>
    </div>
    </div>
  );
}
