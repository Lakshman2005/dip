import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Microscope, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="flex flex-col items-center">
            {/* Hero Section */}
            <section className="w-full relative py-20 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-clinical-gradient opacity-90 -z-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-extrabold text-clinical-900 tracking-tight mb-6">
                            Next-Gen <span className="text-protocol-600">Radiography</span> Image Fusion
                        </h1>
                        <p className="mt-4 max-w-2xl text-xl text-clinical-600 mx-auto mb-10">
                            Enhance local details, preserve high-frequency structures, and reduce noise in medical imaging using Non-Subsampled Shearlet Transform (NSST).
                        </p>
                        <div className="flex justify-center gap-4">
                            <Link
                                to="/tool"
                                className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl shadow-lg text-white bg-protocol-600 hover:bg-protocol-700 transition-all hover:scale-105"
                            >
                                Try Fusion Tool
                                <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
                            </Link>
                            <Link
                                to="/about"
                                className="inline-flex items-center px-8 py-4 border border-clinical-300 text-lg font-medium rounded-xl shadow-sm text-clinical-700 bg-white hover:bg-clinical-50 transition-all"
                            >
                                Learn More
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Feature Highlights */}
            <section className="py-20 bg-white w-full">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <FeatureCard
                            icon={<Microscope className="h-10 w-10 text-protocol-500" />}
                            title="Multi-Scale Analysis"
                            description="Decomposes images into frequency bands to isolate fine structures and suppress background noise effectively."
                        />
                        <FeatureCard
                            icon={<Activity className="h-10 w-10 text-protocol-500" />}
                            title="Structural Preservation"
                            description="Advanced fusion rules ensure that critical anatomical details are conserved from both exposure sources."
                        />
                        <FeatureCard
                            icon={<Zap className="h-10 w-10 text-protocol-500" />}
                            title="Real-Time Metrics"
                            description="Instantly evaluate fusion quality with comprehensive metrics like PSNR, SSIM, and Image Entropy."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="glass-card p-8 rounded-2xl flex flex-col items-center text-center transition-all bg-white"
    >
        <div className="mb-6 p-4 bg-protocol-50 rounded-full">
            {icon}
        </div>
        <h3 className="text-xl text-clinical-900 font-semibold mb-3">{title}</h3>
        <p className="text-clinical-600">{description}</p>
    </motion.div>
);

export default Home;
