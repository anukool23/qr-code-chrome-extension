import QrDropdown from "./components/QrDropdown";

export default function App() {
  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-xl font-bold text-center mb-4">
          QR Code Viewer
        </h1>
        <QrDropdown />
      </div>
    </div>
  );
}
