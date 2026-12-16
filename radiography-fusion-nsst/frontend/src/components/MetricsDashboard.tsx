import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, BarChart2, Eye } from 'lucide-react';

interface MetricsProps {
    psnr: number;
    ssim: number;
    ie: number;
    sd: number;
    sf: number;
    nrss: number;
}

const MetricsDashboard = ({ metrics }: { metrics: MetricsProps | null }) => {
    if (!metrics) return null;

    const chartData = [
        { name: 'PSNR (dB)', value: metrics.psnr, fill: '#0ea5e9' },
        { name: 'SSIM (x100)', value: metrics.ssim * 100, fill: '#8b5cf6' },
        { name: 'IE (Entropy)', value: metrics.ie, fill: '#14b8a6' },
        { name: 'SD (Contrast)', value: metrics.sd, fill: '#f43f5e' },
        { name: 'SF (Clarity)', value: metrics.sf, fill: '#6366f1' },
        { name: 'NRSS (Sharp x10)', value: metrics.nrss * 10, fill: '#f59e0b' },
    ];

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-clinical-200 p-6">
            <div className="flex items-center gap-2 mb-6 border-b pb-4 border-clinical-100">
                <BarChart2 className="w-6 h-6 text-protocol-600" />
                <h3 className="text-xl font-bold text-clinical-900">Research Evaluation Dashboard (Table 6)</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                <MetricCard icon={<Activity />} title="PSNR" value={`${metrics.psnr.toFixed(4)}`} desc="Peak Signal Noise Ratio" color="text-sky-500" bg="bg-sky-50" />
                <MetricCard icon={<Eye />} title="SSIM" value={metrics.ssim.toFixed(4)} desc="Structural Similarity" color="text-violet-500" bg="bg-violet-50" />
                <MetricCard icon={<BarChart2 />} title="IE (Entropy)" value={metrics.ie.toFixed(4)} desc="Information Enrichment" color="text-teal-500" bg="bg-teal-50" />

                <MetricCard icon={<Activity />} title="SD" value={metrics.sd.toFixed(4)} desc="Standard Deviation" color="text-rose-500" bg="bg-rose-50" />
                <MetricCard icon={<BarChart2 />} title="SF" value={metrics.sf.toFixed(4)} desc="Spatial Frequency" color="text-indigo-500" bg="bg-indigo-50" />
                <MetricCard icon={<Eye />} title="NRSS" value={metrics.nrss.toFixed(4)} desc="Structural Sharpness" color="text-amber-500" bg="bg-amber-50" />
            </div>

            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                        <XAxis type="number" />
                        <YAxis dataKey="name" type="category" width={120} tick={{ fill: '#475569', fontSize: 11 }} />
                        <Tooltip
                            cursor={{ fill: '#f1f5f9' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar 
                            dataKey="value" 
                            radius={[0, 4, 4, 0]} 
                            isAnimationActive={true}
                            animationDuration={1500}
                            animationEasing="ease-in-out"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const MetricCard = ({ icon, title, value, desc, color, bg }: any) => (
    <div className="flex flex-col p-4 rounded-xl border border-clinical-100 bg-clinical-50/50">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${bg} ${color}`}>
            {icon}
        </div>
        <span className="text-clinical-500 text-sm font-medium">{title}</span>
        <span className={`text-2xl font-bold mt-1 ${color}`}>{value}</span>
        <span className="text-clinical-400 text-xs mt-1">{desc}</span>
    </div>
);

export default MetricsDashboard;
