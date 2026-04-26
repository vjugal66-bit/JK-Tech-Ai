import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import LoadingScreen from '../components/Loading/LoadingScreen';
import { AnimatePresence } from 'framer-motion';

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Suspense fallback={<LoadingScreen />}>
          <AnimatePresence mode="wait">
            <Outlet />
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
