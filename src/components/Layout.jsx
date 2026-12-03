import React, { Suspense } from 'react';
import { Outlet } from 'react-router';

import Header from './Header';
import Footer from './Footer';
import { Loading } from './Status.jsx';

function Layout() {
    return (
        <div className="layout">
            <Header />

            <main className="container">
                <Suspense fallback={<Loading />}>
                    <Outlet />
                </Suspense>
            </main>

            <Footer />
        </div>
    );
}

export default Layout;