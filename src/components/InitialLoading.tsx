import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from '../pages/Home';
import { Loader } from './Loader';
import { Layout } from './Layout';

const AppContent: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <AnimatePresence mode="wait">
                {loading ? (
                    <Loader key="loader" />
                ) : (
                    <Layout key="main">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={location.pathname}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <Routes location={location}>
                                    <Route path="/" element={<Home />} />
                                </Routes>
                            </motion.div>
                        </AnimatePresence>
                    </Layout>
                )}
            </AnimatePresence>
        </>
    );
};

export default AppContent