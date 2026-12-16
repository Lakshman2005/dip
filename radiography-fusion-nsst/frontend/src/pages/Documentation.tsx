import { FileText, Github, Mail, MapPin } from 'lucide-react';

export const Documentation = () => {
    return (
        <div className="max-w-5xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl shadow-sm border border-clinical-200 p-8 md:p-12 mb-8">
                <div className="flex items-center gap-3 mb-8 border-b pb-6 border-clinical-100">
                    <FileText className="h-8 w-8 text-protocol-600" />
                    <h1 className="text-3xl font-bold text-clinical-900">Technical Documentation</h1>
                </div>

                <div className="prose prose-protocol max-w-none text-clinical-700">
                    <h3>Algorithm Pipeline</h3>
                    <p>
                        The backend engine implements a robust multiscale transform to execute the fusion of two input radiographs (typically taken under varying exposures or energies).
                    </p>

                    <h4>1. Pre-processing</h4>
                    <p>
                        The images are first converted to grayscale matrices and normalized. Perfect spatial registration is assumed for this application.
                    </p>

                    <h4>2. Decomposition</h4>
                    <p>
                        Images are decomposed utilizing a Non-subsampled Contourlet/Shearlet paradigm. This decomposes the original image into one low-frequency component (representing the approximation) and multiple directional high-frequency components (representing edges and details).
                    </p>

                    <h4>3. Fusion Rules</h4>
                    <ul>
                        <li><strong>Low-frequency Rule:</strong> A weighted averaging or local energy matching algorithm is employed to retain the global contrast and structural brightness of both source images.</li>
                        <li><strong>High-frequency Rule:</strong> Based on the 'absolute maximum' or local spatial frequency variation. This ensures that the sharpest edges, critical for identifying fractures or anomalies, are carried over.</li>
                    </ul>

                    <h4>4. Reconstruction</h4>
                    <p>
                        The fused coefficients are fed into the inverse transform to yield the final enhanced composite image.
                    </p>

                    <hr className="my-8 border-clinical-200" />

                    <h3>Evaluation Metrics</h3>
                    <div className="bg-clinical-50 p-6 rounded-xl border border-clinical-100">
                        <h4 className="mt-0 text-clinical-900 font-semibold">Peak Signal-to-Noise Ratio (PSNR)</h4>
                        <p className="text-sm">Assesses the ratio between the maximum possible power of a signal and the power of corrupting noise.</p>

                        <h4 className="text-clinical-900 font-semibold">Structural Similarity Index (SSIM)</h4>
                        <p className="text-sm">Measures the perceived structural information change between the fused and original images (scale of -1 to 1, where 1 is identical).</p>

                        <h4 className="text-clinical-900 font-semibold">Image Entropy (IE)</h4>
                        <p className="text-sm">Quantifies the amount of information contained in a generated image. Higher entropy usually signifies that the fused image contains richer details.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const Contact = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl shadow-sm border border-clinical-200 p-8 md:p-12 text-center">
                <h1 className="text-3xl font-bold text-clinical-900 mb-4">Contact Research Team</h1>
                <p className="text-clinical-600 mb-12">
                    Interested in the algorithm, research paper, or clinical deployment? Reach out to us.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-protocol-50 rounded-full flex items-center justify-center mb-4 text-protocol-600">
                            <Mail className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-clinical-900">Email</h3>
                        <p className="text-clinical-500 text-sm mt-1">research@medical-nsst.edu</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-protocol-50 rounded-full flex items-center justify-center mb-4 text-protocol-600">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-clinical-900">Institution</h3>
                        <p className="text-clinical-500 text-sm mt-1">Imaging Science Lab<br />University Hospital</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-protocol-50 rounded-full flex items-center justify-center mb-4 text-protocol-600">
                            <Github className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-clinical-900">Repository</h3>
                        <p className="text-clinical-500 text-sm mt-1">github.com/lab/nsst-fusion</p>
                    </div>
                </div>

                <form className="mt-16 text-left max-w-lg mx-auto space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-clinical-700 mb-1">Name</label>
                        <input type="text" className="w-full px-4 py-2 border border-clinical-300 rounded-lg focus:ring-2 focus:ring-protocol-500 focus:border-protocol-500 outline-none transition-all" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-clinical-700 mb-1">Email</label>
                        <input type="email" className="w-full px-4 py-2 border border-clinical-300 rounded-lg focus:ring-2 focus:ring-protocol-500 focus:border-protocol-500 outline-none transition-all" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-clinical-700 mb-1">Message</label>
                        <textarea rows={4} className="w-full px-4 py-2 border border-clinical-300 rounded-lg focus:ring-2 focus:ring-protocol-500 focus:border-protocol-500 outline-none transition-all"></textarea>
                    </div>
                    <button type="button" className="w-full bg-protocol-600 hover:bg-protocol-700 text-white font-medium py-3 rounded-lg transition-colors shadow-md">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};
