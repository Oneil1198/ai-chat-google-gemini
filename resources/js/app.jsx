import "@/index.css";

import { createInertiaApp } from '@inertiajs/react'
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers'
import { createRoot } from 'react-dom/client'

import { ThemeProvider } from "@/context/ThemeContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createInertiaApp({

    resolve: (name) =>
        resolvePageComponent(
           `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx')
        ),

    setup({ el, App, props }) {

        createRoot(el).render(

            <ThemeProvider>
                 <ToastContainer position="top-right" autoClose={4000} />
                <App {...props} />
            </ThemeProvider>
        )
    },
})