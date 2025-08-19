import { useState } from "react";
import QRCode from "react-qr-code";

export default function QrDropdown() {
    const [qrTexts, setQrTexts] = useState([]);
    const [selected, setSelected] = useState("");

    const handleGenerate = () => {
        setSelected(qrTexts);
    };

    return (
        <div className="p-4 w-72 flex flex-col justify-between items-center mt-2">
            <div>
                <input
                    className="border border-gray-300 rounded-lg w-full"
                    type="text"
                    value={qrTexts}
                    onChange={(e) => setQrTexts(e.target.value)}
                    placeholder="Enter text here"
                    style={{ padding: "8px", marginRight: "10px" }}
                />
            </div>
            <div className="flex justify-between items-center mt-2">
                <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-center"
                    onClick={handleGenerate}
                >
                    Generate QR
                </button>
            </div>

            {selected && (
                <div className="mt-4 flex justify-center p-4 bg-white rounded-lg shadow">
                    {/* Generate QR dynamically */}
                    <QRCode value={selected} size={200} />
                </div>
            )}
        </div>
    );
}
