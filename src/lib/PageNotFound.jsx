import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Sparkles } from 'lucide-react';


export default function PageNotFound() {
    const location = useLocation();
    const pageName = location.pathname.substring(1);

    // Serve a real 404 to crawlers once the page is rendered
    useEffect(() => {
        const meta = document.createElement('meta');
        meta.name = 'prerender-status-code';
        meta.content = '404';
        document.head.appendChild(meta);
        return () => { document.head.removeChild(meta); };
    }, []);

    const { data: authData, isFetched } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try {
                const user = await base44.auth.me();
                return { user, isAuthenticated: true };
            } catch (error) {
                return { user: null, isAuthenticated: false };
            }
        }
    });

    return (
        <div className="flex min-h-screen items-center justify-center p-6">
            <div className="w-full max-w-md">
                <div className="space-y-6 text-center">
                    {/* 404 Error Code */}
                    <div className="space-y-3">
                        <span className="eyebrow">
                            <Sparkles className="h-3 w-3 text-aurora-pink" />
                            StyleMe
                        </span>
                        <h1 className="font-display bg-gradient-to-r from-primary via-[#c458ca] to-aurora-pink bg-clip-text text-[80px] font-bold leading-none text-transparent">404</h1>
                    </div>

                    {/* Main Message */}
                    <div className="space-y-2">
                        <h2 className="font-display text-xl font-semibold text-foreground">Page Not Found</h2>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            The page <span className="font-medium text-foreground">"{pageName}"</span> could not be found in this application.
                        </p>
                    </div>

                    {/* Admin Note */}
                    {isFetched && authData?.isAuthenticated && authData?.user?.role === 'admin' && (
                        <div className="surface mt-6 p-4 text-left">
                            <div className="flex items-start gap-3">
                                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                                <div className="space-y-1">
                                    <p className="text-sm font-semibold text-foreground">Admin Note</p>
                                    <p className="text-[13px] leading-relaxed text-muted-foreground">
                                        This could mean that the AI hasn't implemented this page yet. Ask it to implement it in the chat.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Action Button */}
                    <div className="pt-4">
                        <Link to="/" className="btn-aurora !rounded-xl !py-3 !text-[15px]">
                            <ArrowLeft className="h-4 w-4" />
                            Go Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}