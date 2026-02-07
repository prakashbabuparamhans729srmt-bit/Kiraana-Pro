'use client';

import AppLogo from "./AppLogo";
import { cn } from "@/lib/utils";

export default function AuthLayout({ children, activeStep = 1 }: { children: React.ReactNode; activeStep?: number; }) {
    const steps = [
        { id: 1, title: "अपना खाता बनाएं" },
        { id: 2, title: "अपनी दुकान सेटअप करें" },
        { id: 3, title: "बिलिंग शुरू करें" },
    ];

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            <div className="hidden lg:flex flex-col items-start justify-between p-12 bg-zinc-900 text-white">
                <div className="flex items-center gap-4">
                    <AppLogo />
                    <h1 className="text-2xl font-bold tracking-tight">Kiraana Pro</h1>
                </div>
                <div className="w-full max-w-md">
                    <h2 className="text-5xl font-bold tracking-tight">Get Started with Us.</h2>
                    <p className="mt-4 text-lg text-zinc-400">Complete these easy steps to register your account.</p>
                    <div className="mt-12 space-y-4 w-full">
                        {steps.map(step => (
                            <div key={step.id} className={cn(
                                "flex items-center gap-4 p-4 rounded-lg transition-colors",
                                activeStep === step.id ? 'bg-white text-black' : 'bg-white/10'
                            )}>
                                <div className={cn(
                                    "flex items-center justify-center h-8 w-8 rounded-full font-bold",
                                    activeStep === step.id ? 'bg-black text-white' : 'bg-white/20'
                                )}>
                                    {step.id}
                                </div>
                                <span className="font-semibold">{step.title}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="text-sm text-zinc-500">
                    © {new Date().getFullYear()} Kiraana Pro Inc.
                </div>
            </div>
            <div className="flex items-center justify-center p-4 sm:p-8 bg-background">
               {children}
            </div>
        </div>
    );
}
