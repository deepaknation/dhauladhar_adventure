import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Heart, Wind, Award, Plane } from 'lucide-react';

const LocalGuide = () => {
    const pilots = [
        {
            name: "Surender Singh",
            role: "Founder & Chief Pilot",
            exp: "16 Years Experience",
            desc: "The visionary behind Localbir. With 16 years of mastery in the skies over Bir Billing, Surender has trained dozens of pilots and led thousands of safe tandem flights.",
            image: "/surender%20singh.jpeg",
            specialty: "Founder",
            color: "bg-purple-600",
            flights: "4500+ Flights",
            position: "object-top"
        },
        {
            name: "Sahib Singh",
            role: "Senior Paragliding Pilot",
            exp: "16 Years Experience",
            desc: "A veteran of the Bir Billing skies with an exceptional safety record. Sahib's expertise and steady hands make him one of the most trusted pilots in the valley.",
            image: "/sahib%20singh.jpeg",
            specialty: "Senior Pilot",
            color: "bg-orange-500",
            flights: "4000+ Flights",
            position: "object-center"
        },
        {
            name: "Shani Kumar",
            role: "Certified Paragliding Pilot",
            exp: "10 Years Experience",
            desc: "A skilled and agile pilot known for smooth landings and breathtaking routes. Shani ensures every passenger experiences the best of Bir Billing from the air.",
            image: "/shani%20kumar.JPG",
            specialty: "Scenic Routes",
            color: "bg-emerald-500",
            flights: "2800+ Flights",
            position: "object-center"
        },
        {
            name: "Shannu Thakur",
            role: "Adventure Pilot",
            exp: "11 Years Experience",
            desc: "Passionate about high-altitude flights and aerial photography spots. Shannu brings energy and confidence to every flight, making it an unforgettable adventure.",
            image: "/shannu%20thakur.jpeg",
            specialty: "High Altitude",
            color: "bg-sky-500",
            flights: "3000+ Flights",
            position: "object-center"
        }
    ];

    return (
        <section id="guide" className="py-20 bg-slate-50 overflow-hidden relative">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[5%] w-96 h-96 bg-sky-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50" />
                <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sky-500 font-bold tracking-wider uppercase text-sm"
                    >
                        Certified & Trusted
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black text-slate-900 mt-2 mb-4"
                    >
                        Meet Your <span className="text-sky-500">Local Pilots</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-600 max-w-2xl mx-auto text-lg"
                    >
                        Our HPCA-certified paragliding pilots have hundreds of flights each. Your safety and thrill are in the best hands.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pilots.map((pilot, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-3xl p-4 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group"
                        >
                            {/* Image Container */}
                            <div className="relative h-80 rounded-2xl overflow-hidden mb-6">
                                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10`} />
                                <img
                                    src={pilot.image}
                                    alt={pilot.name}
                                    className={`w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ${pilot.position}`}
                                />


                                <div className="absolute bottom-4 left-4 z-20">
                                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-2 ${pilot.color}`}>
                                        {pilot.specialty}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-1">{pilot.name}</h3>
                                    <p className="text-white/80 text-sm font-medium flex items-center gap-1">
                                        <Star size={14} className="fill-yellow-400 text-yellow-400" /> {pilot.exp}
                                    </p>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="px-2 pb-4">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wide flex items-center gap-2">
                                            <ShieldCheck size={16} className="text-sky-500" /> {pilot.role}
                                        </h4>
                                        <p className="text-xs text-slate-400 font-medium flex items-center gap-1 mt-1">
                                            <Plane size={12} className="text-sky-400" /> {pilot.flights}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                                    {pilot.desc}
                                </p>

                                <button className="w-full py-3 rounded-xl bg-slate-50 text-slate-700 font-bold text-sm hover:bg-sky-50 hover:text-sky-600 transition-colors flex items-center justify-center gap-2 group-hover:shadow-md">
                                    Fly with {pilot.name} <Wind size={16} className="group-hover:text-sky-500 transition-colors" />
                                </button>
                            </div>

                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LocalGuide;
