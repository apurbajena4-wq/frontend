import React from 'react';

const BackgroundLayout = ({ children }) => {
    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-background">
            {/* Floating Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary/20 blur-[100px] animate-float mix-blend-multiply filter pointer-events-none"></div>
            <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-secondary/20 blur-[100px] animate-float-delayed mix-blend-multiply filter pointer-events-none"></div>
            <div className="absolute bottom-[-10%] left-[20%] w-[45vw] h-[45vw] rounded-full bg-accent/20 blur-[100px] animate-float mix-blend-multiply filter pointer-events-none"></div>

            {/* Content */}
            <div className="relative z-10 w-full min-h-screen flex flex-col">
                {children}
            </div>
        </div>
    );
};

export default BackgroundLayout;
