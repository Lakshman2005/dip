import { useState } from 'react';
import axios from 'axios';
import { ArrowLeftRight, Download, RefreshCw } from 'lucide-react';
import ImageUploader from '../components/ImageUploader';
import MetricsDashboard from '../components/MetricsDashboard';

const FusionTool = () => {
    const [img1, setImg1] = useState<{ url: string | null, file: File | null }>({ url: null, file: null });
    const [img2, setImg2] = useState<{ url: string | null, file: File | null }>({ url: null, file: null });
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState<{ image: string, metrics: any } | null>(null);
    const [strategy, setStrategy] = useState("pso");

    const handleFuse = async () => {
        if (!img1.file || !img2.file) return;

        setIsProcessing(true);
        const formData = new FormData();
        formData.append('image1', img1.file);
        formData.append('image2', img2.file);
        formData.append('strategy', strategy);

        try {
            const response = await axios.post('http://localhost:8000/api/fuse', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setResult({
                image: `data:image/jpeg;base64,${response.data.fused_image_base64}`,
                metrics: response.data.metrics
            });
        } catch (error) {
            console.error('Error during fusion:', error);
            alert('Failed to process image fusion. Please ensure the backend is running and images are valid.');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleReset = () => {
        setImg1({ url: null, file: null });
        setImg2({ url: null, file: null });
        setResult(null);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold text-clinical-900 mb-4">NSST Fusion Workspace</h1>
                <p className="text-clinical-600 max-w-2xl mx-auto">Upload two X-ray images (e.g., standard exposure vs high exposure, or bone-optimized vs tissue-optimized) to generate a detailed composite image.</p>
            </div>

            {!result ? (
                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-clinical-200">
                            <ImageUploader
                                label="Radiography Image 1"
                                image={img1.url}
                                setImage={(url, file) => setImg1({ url, file })}
                            />
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-clinical-200">
                            <ImageUploader
                                label="Radiography Image 2"
                                image={img2.url}
                                setImage={(url, file) => setImg2({ url, file })}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-6">
                        <div className="w-full max-w-sm flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-clinical-200">
                            <label className="text-sm font-semibold text-clinical-700 whitespace-nowrap">Optimization Model:</label>
                            <select 
                                value={strategy} 
                                onChange={(e) => setStrategy(e.target.value)}
                                className="w-full border border-clinical-300 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-protocol-500 text-clinical-900 bg-clinical-50"
                            >
                                <option value="min">Minimum Value Method (Baseline)</option>
                                <option value="max">Maximum Value Method (Baseline)</option>
                                <option value="pso">Particle Swarm Optimization (PSO)</option>
                                <option value="sfo">Sunflower Optimization (SFO)</option>
                                <option value="jaya">Jaya Optimization Framework</option>
                                <option value="jaya_sfo">Hybrid Jaya-SFO Model</option>
                            </select>
                        </div>

                        <button
                            onClick={handleFuse}
                            disabled={!img1.file || !img2.file || isProcessing}
                            className={`flex items-center px-10 py-4 rounded-xl text-lg font-semibold text-white transition-all shadow-lg ${(!img1.file || !img2.file) ? 'bg-clinical-300 cursor-not-allowed' :
                                isProcessing ? 'bg-protocol-400 cursor-wait' : 'bg-protocol-600 hover:bg-protocol-700 hover:scale-105'
                                }`}
                        >
                            {isProcessing ? (
                                <>
                                    <RefreshCw className="animate-spin w-5 h-5 mr-3" />
                                    Processing NSST Fusion...
                                </>
                            ) : (
                                <>
                                    <ArrowLeftRight className="w-5 h-5 mr-3" />
                                    Fuse Images
                                </>
                            )}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="space-y-8 animate-fade-in-up">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Inputs Thumbnail */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-clinical-200">
                                <h4 className="text-sm font-semibold text-clinical-500 mb-2 uppercase tracking-wide">Source 1</h4>
                                <img src={img1.url!} className="w-full h-48 object-cover rounded-xl border border-clinical-100" />
                            </div>
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-clinical-200">
                                <h4 className="text-sm font-semibold text-clinical-500 mb-2 uppercase tracking-wide">Source 2</h4>
                                <img src={img2.url!} className="w-full h-48 object-cover rounded-xl border border-clinical-100" />
                            </div>
                        </div>

                        {/* Results Viewer */}
                        <div className="lg:col-span-2">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-protocol-200 h-full flex flex-col">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-xl font-bold text-protocol-900">Enhanced Composite Image</h3>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={handleReset}
                                            className="px-4 py-2 text-sm font-medium text-clinical-600 bg-clinical-100 rounded-lg hover:bg-clinical-200 transition-colors"
                                        >
                                            Process New Array
                                        </button>
                                        <a
                                            href={result.image}
                                            download="nsst_fused_result.jpg"
                                            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-protocol-600 rounded-lg hover:bg-protocol-700 transition-colors"
                                        >
                                            <Download className="w-4 h-4 mr-2" />
                                            Download
                                        </a>
                                    </div>
                                </div>

                                <div className="flex-grow bg-clinical-50 rounded-xl overflow-hidden shadow-inner border border-clinical-200 flex items-center justify-center p-2 relative group">
                                    <img src={result.image} className="w-full h-full object-contain rounded-lg" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Metrics */}
                    <MetricsDashboard metrics={result.metrics} />
                </div>
            )}
        </div>
    );
};

export default FusionTool;
