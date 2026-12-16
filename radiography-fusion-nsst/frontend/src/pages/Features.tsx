import { Layers, Activity, Zap, Monitor, Save, ActivitySquare } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const Features = () => {
    const features = [
        {
            icon: <Layers className="h-8 w-8 text-protocol-600" />,
            title: "Multi-Scale Analysis",
            description: "Decomposes source images into frequency bands utilizing NSST, allowing precise separation of background variation from fine structural details."
        },
        {
            icon: <ActivitySquare className="h-8 w-8 text-protocol-600" />,
            title: "Intelligent Feature Fusion",
            description: "Applies independent fusion rules for low and high-frequency coefficients, preserving overall image energy while enhancing clear edge details."
        },
        {
            icon: <Zap className="h-8 w-8 text-protocol-600" />,
            title: "Noise Reduction",
            description: "Significantly reduces exposure grain and electronic noise inherent in digital radiography through thresholded coefficient merging."
        },
        {
            icon: <Activity className="h-8 w-8 text-protocol-600" />,
            title: "Contrast Enhancement",
            description: "Balances uneven grayscale distributions, revealing hidden anatomical structures in both highly dense and soft tissue regions simultaneously."
        },
        {
            icon: <Monitor className="h-8 w-8 text-protocol-600" />,
            title: "Real-Time Visualization",
            description: "Interactive dashboard featuring side-by-side comparisons, synchronized zooming, and detailed evaluation metrics (PSNR, SSIM, IE)."
        },
        {
            icon: <Save className="h-8 w-8 text-protocol-600" />,
            title: "Export & Reporting",
            description: "Easily download the enhanced, fused radiography images for inclusion in diagnostic reports or clinical research."
        }
    ];

    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item: Variants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300 } }
    };

    return (
        <div className="py-16 bg-clinical-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
                <h2 className="text-base text-protocol-600 font-semibold tracking-wide uppercase">Capabilities</h2>
                <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-clinical-900 sm:text-4xl">
                    Advanced Fusion Engine
                </p>
                <p className="mt-4 max-w-2xl text-xl text-clinical-500 mx-auto">
                    Our platform integrates cutting-edge image processing algorithms tailored specifically for clinical applications.
                </p>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
                {features.map((feature, idx) => (
                    <motion.div key={idx} variants={item} className="bg-white rounded-2xl p-8 shadow-sm border border-clinical-200 hover:shadow-md transition-shadow">
                        <div className="bg-protocol-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold text-clinical-900 mb-3">{feature.title}</h3>
                        <p className="text-clinical-600 leading-relaxed">{feature.description}</p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default Features;
