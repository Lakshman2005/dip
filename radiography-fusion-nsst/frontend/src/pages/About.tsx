const About = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <div className="glass-card bg-white p-8 md:p-12 rounded-3xl">
                <h1 className="text-3xl md:text-4xl font-bold text-clinical-900 mb-6">About Radiography Image Fusion</h1>

                <div className="prose prose-lg text-clinical-600 max-w-none">
                    <p className="mb-6">
                        Digital radiography is a fundamental diagnostic tool in modern medicine. However, generating a single X-ray image that perfectly captures both dense bone structures and soft tissues simultaneously is a significant clinical challenge due to the dynamic range limitations of current sensors.
                    </p>

                    <h2 className="text-2xl font-semibold text-clinical-800 mb-4 mt-8">The Problem</h2>
                    <ul className="list-disc pl-6 mb-6 space-y-2">
                        <li>Single exposure images often suffer from uneven grayscale distribution.</li>
                        <li>Low exposure may lose detail in dense regions (bones).</li>
                        <li>High exposure can "wash out" soft tissues.</li>
                        <li>Image noise and clarity issues complicate accurate diagnosis.</li>
                    </ul>

                    <h2 className="text-2xl font-semibold text-clinical-800 mb-4 mt-8">The NSST Solution</h2>
                    <p className="mb-6">
                        The <strong>Non-Subsampled Shearlet Transform (NSST)</strong> addresses these limitations through advanced multi-scale geometric analysis. By fusing multiple images taken at different exposures (or modalities), the enhanced composite image retains the best features of all inputs.
                    </p>

                    <div className="bg-protocol-50 p-6 rounded-xl border border-protocol-100 mb-6">
                        <h3 className="text-lg font-medium text-protocol-800 mb-2">How it works:</h3>
                        <ol className="list-decimal pl-5 space-y-2 text-protocol-700">
                            <li>Images are perfectly registered and aligned.</li>
                            <li>NSST decomposes each image into a low-frequency approximation and multiple high-frequency detail components.</li>
                            <li>Local energy and variance rules select the optimal coefficients.</li>
                            <li>An inverse NSST reconstructs the final diagnostic-quality image.</li>
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
