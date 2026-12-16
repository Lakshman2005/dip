import { useCallback } from 'react';
import { UploadCloud, X } from 'lucide-react';

interface ImageUploaderProps {
    label: string;
    image: string | null;
    setImage: (url: string | null, file: File | null) => void;
}

const ImageUploader = ({ label, image, setImage }: ImageUploaderProps) => {
    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = () => setImage(reader.result as string, file);
            reader.readAsDataURL(file);
        }
    }, [setImage]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setImage(reader.result as string, file);
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="flex flex-col h-full">
            <h3 className="text-lg font-semibold text-clinical-800 mb-3">{label}</h3>
            <div
                className={`relative flex-grow min-h-[300px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all ${image ? 'border-protocol-400 bg-clinical-50' : 'border-clinical-300 bg-white hover:bg-clinical-50 hover:border-protocol-400'
                    }`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
            >
                {image ? (
                    <div className="absolute inset-0 p-2">
                        <button
                            onClick={() => setImage(null, null)}
                            className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md text-clinical-600 hover:text-red-500 transition-colors z-10"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <img src={image} alt={label} className="w-full h-full object-contain rounded-xl" />
                    </div>
                ) : (
                    <label className="flex flex-col items-center cursor-pointer p-8 w-full h-full justify-center">
                        <div className="w-16 h-16 bg-protocol-50 text-protocol-500 rounded-full flex items-center justify-center mb-4">
                            <UploadCloud className="w-8 h-8" />
                        </div>
                        <span className="text-clinical-700 font-medium mb-1">Drag & drop image here</span>
                        <span className="text-clinical-400 text-sm mb-6">or click to browse from device</span>
                        <span className="px-6 py-2 bg-clinical-100 text-clinical-700 rounded-lg text-sm font-medium hover:bg-clinical-200 transition-colors">
                            Select {label}
                        </span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleChange} />
                    </label>
                )}
            </div>
        </div>
    );
};

export default ImageUploader;
