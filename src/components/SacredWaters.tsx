import React, { useState, useEffect } from 'react';
import { Droplet, Wallet, Info, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';

type BlessingType = '10%' | '20%' | '30%' | '40%' | '50%' | '75%' | '100%' | 'Free Mint';

interface BlessingDistribution {
    type: BlessingType;
    count: number;
    total: number;
}

const SacredWaters = () => {
    const [walletConnected, setWalletConnected] = useState(false);
    const [showBlessingDetails, setShowBlessingDetails] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [mintResult, setMintResult] = useState<{ blessing: BlessingType } | null>(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [isMinting, setIsMinting] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);

    const BLESSING_DISTRIBUTION: BlessingDistribution[] = [
        { type: '10%', count: 5834, total: 6666 },
        { type: '20%', count: 2917, total: 3333 },
        { type: '30%', count: 2083, total: 2500 },
        { type: '40%', count: 1250, total: 1667 },
        { type: '50%', count: 833, total: 1250 },
        { type: '75%', count: 500, total: 750 },
        { type: '100%', count: 250, total: 417 },
        { type: 'Free Mint', count: 50, total: 83 },
    ];

    const MINT_COUNTS = {
        blessing: {
            minted: BLESSING_DISTRIBUTION.reduce((sum, b) => sum + b.count, 0),
            total: BLESSING_DISTRIBUTION.reduce((sum, b) => sum + b.total, 0),
        },
    };

    const USER_BALANCE = {
        sol: 5.23,
        proPass: 2,
    };

    const connectWallet = () => {
        setWalletConnected(true);
        setErrorMessage('');
    };

    const handleMint = () => {
        setIsMinting(true);
        setTimeout(() => {
            const availableBlessings = BLESSING_DISTRIBUTION
                .filter(b => b.count < b.total)
                .map(b => b.type);
            const randomBlessing = availableBlessings[
                Math.floor(Math.random() * availableBlessings.length)
            ];
            setMintResult({ blessing: randomBlessing });
            setIsMinting(false);
            setShowModal(false);
        }, 2000);
    };

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (!target.closest('.tooltip-button')) setShowTooltip(false);
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const hasSufficientBalance = USER_BALANCE.proPass >= 1;

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0a0e2a] via-[#0f1a3a] to-[#131629] text-white relative overflow-hidden">
            {/* Optimized Background Animations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-[#0a1a4a] opacity-80">
                    {/* Sacred Pool Center */}
                    <motion.div
                        className="absolute top-1/2 left-1/2 w-screen h-screen bg-gradient-radial from-[#4facfe]/20 via-[#4facfe]/5 to-transparent rounded-full filter blur-2xl will-change-transform-opacity"
                        style={{
                            transform: 'translate(-50%, -50%)',
                        }}
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.2, 0.3, 0.2],
                        }}
                        transition={{
                            duration: 30,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut",
                        }}
                    />

                    {/* Simplified Sacred Pool Halo */}
                    <motion.div
                        className="absolute top-1/2 left-1/2 w-screen h-screen bg-gradient-radial from-[#9d71ea]/10 via-transparent to-transparent rounded-full filter blur-2xl will-change-transform-opacity"
                        style={{
                            transform: 'translate(-50%, -50%)',
                        }}
                        animate={{
                            scale: [0.9, 1, 0.9],
                            opacity: [0.1, 0.2, 0.1],
                        }}
                        transition={{
                            duration: 25,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut",
                            delay: 5,
                        }}
                    />

                    {/* Reduced Concentric Ripples */}
                    {Array.from({ length: 3 }).map((_, i) => (
                        <motion.div
                            key={`concentric-ripple-${i}`}
                            className="absolute rounded-full border ripple-effect will-change-transform-opacity"
                            style={{
                                width: '150px',
                                height: '150px',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                borderColor: i % 2 === 0 ? 'rgba(79, 172, 254, 0.3)' : 'rgba(157, 113, 234, 0.3)',
                                boxShadow: `0 0 10px ${i % 2 === 0 ? 'rgba(79, 172, 254, 0.3)' : 'rgba(157, 113, 234, 0.3)'}`,
                            }}
                            animate={{
                                scale: [0, 2],
                                opacity: [0.5, 0],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: i * 0.8,
                                ease: "easeOut",
                            }}
                        />
                    ))}

                    {/* Simplified Water Surface Reflections */}
                    <div className="absolute inset-0 overflow-hidden">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <motion.div
                                key={`water-reflection-${i}`}
                                className="absolute bg-gradient-to-r from-transparent via-[#4facfe]/20 to-transparent will-change-transform-opacity"
                                style={{
                                    width: '200%',
                                    height: `${Math.random() * 3 + 2}px`,
                                    top: `${Math.random() * 100}%`,
                                    left: '-100%',
                                    transform: `rotate(${Math.random() * 3 - 1.5}deg)`,
                                    //   mixBlendMode: 'screen تخصصی الزامی نیست. ',
                                    filter: 'blur(1px)',
                                }}
                                animate={{
                                    x: ['-10%', '100%'],
                                    opacity: [0, 0.5, 0],
                                }}
                                transition={{
                                    duration: Math.random() * 20 + 20,
                                    repeat: Infinity,
                                    ease: 'linear',
                                    delay: Math.random() * 10,
                                }}
                            />
                        ))}
                    </div>

                    {/* Reduced Underwater Light Rays */}
                    {Array.from({ length: 3 }).map((_, i) => (
                        <motion.div
                            key={`light-ray-${i}`}
                            className="absolute bg-gradient-to-b from-[#4facfe]/30 to-transparent will-change-transform-opacity"
                            style={{
                                width: `${Math.random() * 40 + 30}px`,
                                height: `${Math.random() * 200 + 200}px`,
                                top: '-50px',
                                left: `${Math.random() * 100}%`,
                                mixBlendMode: 'screen',
                                filter: 'blur(6px)',
                                transformOrigin: 'top',
                            }}
                            animate={{
                                scaleY: [0.9, 1.1],
                                opacity: [0.1, 0.3, 0.1],
                            }}
                            transition={{
                                duration: Math.random() * 15 + 15,
                                repeat: Infinity,
                                repeatType: "reverse",
                                ease: "easeInOut",
                                // delay: Math.random chambermaid * 5,
                            }}
                        />
                    ))}

                    {/* Simplified Underwater Currents */}
                    {Array.from({ length: 6 }).map((_, i) => (
                        <motion.div
                            key={`current-${i}`}
                            className="absolute will-change-transform-opacity"
                            style={{
                                width: `${Math.random() * 150 + 150}px`,
                                height: `${Math.random() * 150 + 150}px`,
                                top: `${Math.random() * 120 - 10}%`,
                                left: `${Math.random() * 120 - 10}%`,
                                background: `radial-gradient(ellipse at center, rgba(79, 172, 254, 0.15) 0%, transparent 70%)`,
                                borderRadius: '50%',
                                filter: 'blur(10px)',
                            }}
                            animate={{
                                scale: [1, 1.3, 1],
                                opacity: [0, 0.3, 0],
                            }}
                            transition={{
                                duration: Math.random() * 25 + 20,
                                repeat: Infinity,
                                delay: Math.random() * 10,
                                ease: "easeInOut",
                            }}
                        />
                    ))}

                    {/* Optimized Magical Particles */}
                    {Array.from({ length: 40 }).map((_, i) => (
                        <motion.div
                            key={`sacred-particle-${i}`}
                            className="absolute rounded-full will-change-transform-opacity"
                            style={{
                                width: `${Math.random() * 4 + 2}px`,
                                height: `${Math.random() * 4 + 2}px`,
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                background: Math.random() > 0.5 ? '#9d71ea' : '#4facfe',
                                boxShadow: `0 0 3px ${Math.random() > 0.5 ? 'rgba(157, 113, 234, 0.6)' : 'rgba(79, 172, 254, 0.6)'}`,
                            }}
                            animate={{
                                y: [0, -20],
                                opacity: [0, 0.7, 0],
                            }}
                            transition={{
                                duration: Math.random() * 10 + 8,
                                repeat: Infinity,
                                delay: Math.random() * 10,
                                ease: "easeInOut",
                            }}
                        />
                    ))}

                    {/* Reduced Mystical Orbs */}
                    {Array.from({ length: 4 }).map((_, i) => (
                        <motion.div
                            key={`orb-${i}`}
                            className="absolute rounded-full will-change-transform-opacity"
                            style={{
                                width: `${Math.random() * 15 + 8}px`,
                                height: `${Math.random() * 15 + 8}px`,
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                background: `radial-gradient(circle, rgba(79, 172, 254, 0.6) 0%, rgba(79, 172, 254, 0) 70%)`,
                                filter: 'blur(1px)',
                            }}
                            animate={{
                                y: [0, -50],
                                opacity: [0, 0.6, 0],
                            }}
                            transition={{
                                duration: Math.random() * 15 + 15,
                                repeat: Infinity,
                                delay: Math.random() * 10,
                                ease: "easeInOut",
                            }}
                        />
                    ))}

                    {/* Optimized Caustics Background */}
                    <div className="absolute inset-0 caustics-bg opacity-20 mix-blend-screen">
                        <motion.div
                            className="absolute inset-0 will-change-transform"
                            animate={{
                                backgroundPosition: ['0% 0%', '50% 50%'],
                            }}
                            transition={{
                                duration: 120,
                                repeat: Infinity,
                                ease: 'linear',
                                repeatType: "reverse",
                            }}
                        />
                    </div>

                    {/* Simplified Ground Reflections */}
                    <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-[#0a1a4a]/10 to-transparent">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <motion.div
                                key={`ground-reflection-${i}`}
                                className="absolute bg-[#4facfe]/15 rounded-full will-change-transform-opacity"
                                style={{
                                    width: `${Math.random() * 200 + 80}px`,
                                    height: `${Math.random() * 40 + 15}px`,
                                    bottom: `${Math.random() * 20}%`,
                                    left: `${Math.random() * 100}%`,
                                    filter: 'blur(10px)',
                                }}
                                animate={{
                                    opacity: [0.1, 0.2, 0.1],
                                }}
                                transition={{
                                    duration: Math.random() * 25 + 25,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                        ))}
                    </div>

                    {/* Optimized Droplet Animations */}
                    {Array.from({ length: 8 }).map((_, i) => (
                        <motion.div
                            key={`enhanced-droplet-${i}`}
                            className="absolute text-[#4facfe] opacity-70 will-change-transform-opacity"
                            style={{
                                fontSize: `${Math.random() * 20 + 10}px`,
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                filter: 'drop-shadow(0 0 3px rgba(79, 172, 254, 0.6))',
                            }}
                            animate={{
                                y: [0, -15],
                                opacity: [0.3, 0.6, 0.3],
                            }}
                            transition={{
                                duration: Math.random() * 10 + 10,
                                repeat: Infinity,
                                delay: Math.random() * 5,
                                ease: "easeInOut",
                            }}
                        >
                            <Droplet />
                            <motion.div
                                className="absolute rounded-full border border-[#4facfe]/40 will-change-transform-opacity"
                                style={{
                                    width: '20px',
                                    height: '20px',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    boxShadow: '0 0 8px rgba(79, 172, 254, 0.4)',
                                }}
                                animate={{
                                    scale: [0, 2],
                                    opacity: [0.6, 0],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 5 + 0.5,
                                    ease: "easeOut",
                                }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>

            <header className="fixed top-0 left-0 w-full bg-[#131629]/80 backdrop-blur-sm z-20 border-b border-[#2a305a]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <a href="/dashboard" className="text-[#9d71ea] font-semibold hover:underline">
                        Back to Dashboard
                    </a>
                </div>
            </header>

            <main className="relative z-10 pt-32 pb-16">
                <div className="text-center mb-16 px-4 relative">
                    <div className="relative inline-block">
                        <motion.h1
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-6xl font-bold mb-4 bg-gradient-to-r from-[#9d71ea] to-[#4facfe] inline-block text-transparent bg-clip-text"
                        >
                            Sacred Waters
                        </motion.h1>
                        <motion.div
                            className="absolute -bottom-6 left-0 right-0 h-4 bg-gradient-to-t from-[#4facfe]/30 to-transparent opacity-80 blur-sm"
                            initial={{ scaleX: 0.8, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 0.8 }}
                            transition={{ delay: 0.3 }}
                        />
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300 max-w-3xl mx-auto relative"
                    >
                        <span className="relative z-10">Reach into the Sacred Waters to Claim Your Blessing</span>
                        <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#4facfe] to-transparent opacity-50"></span>
                    </motion.p>
                </div>

                <div className="max-w-4xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-12"
                    >
                        <div className="relative bg-[#1a1e3b]/80 backdrop-blur-sm rounded-xl p-8 border border-[#4facfe]/20 shadow-xl hover:shadow-[#4facfe]/10 transition-shadow duration-300">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#9d71ea]/10 to-[#4facfe]/10 opacity-30 rounded-xl" />
                            <div className="relative z-10">
                                <h2 className="text-3xl font-semibold text-center text-[#4facfe] mb-6 tracking-wide">
                                    The Well of Blessings
                                </h2>
                                <p className="text-lg text-gray-300 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
                                    The Sacred Waters hold powerful blessings for those who possess a PRO Pass.
                                    Burn your pass to receive a random blessing that will enhance your journey.
                                </p>

                                <motion.div
                                    whileHover={{ y: -5 }}
                                    className="bg-[#242952]/50 rounded-lg p-6 flex items-start space-x-4 hover:bg-[#242952]/80 transition-all duration-200 border border-[#4facfe]/20"
                                >
                                    <Sparkles className="w-8 h-8 text-[#4facfe] flex-shrink-0 mt-1" />
                                    <div>
                                        <h3 className="text-xl font-semibold text-white mb-2">Blessing Mint</h3>
                                        <p className="text-gray-300 text-sm leading-relaxed">
                                            Burn <span className="font-bold text-[#9d71ea]">1 PRO Pass</span> to receive:
                                            <ul className="list-disc pl-5 mt-2 space-y-1">
                                                <li>10%-100% increased token rewards</li>
                                                <li>Reduced breeding time</li>
                                                <li>Rare chance for a Free Parent Mint</li>
                                            </ul>
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="bg-[#242952] rounded-lg p-6 text-center border border-[#4facfe]/20 mb-10">
                        <p className="text-sm text-gray-400 mb-2">Blessing NFTs Minted</p>
                        <p className="text-3xl font-bold text-[#4facfe]">
                            {MINT_COUNTS.blessing.minted}
                            <span className="text-gray-400 text-xl"> / {MINT_COUNTS.blessing.total}</span>
                        </p>
                        <button
                            onClick={() => setShowBlessingDetails(!showBlessingDetails)}
                            className="mt-2 text-sm text-gray-400 hover:text-[#4facfe] flex items-center justify-center mx-auto"
                        >
                            {showBlessingDetails ? 'Hide Details' : 'View Distribution'}
                            {showBlessingDetails ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
                        </button>

                        {showBlessingDetails && (
                            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                                {BLESSING_DISTRIBUTION.map((blessing) => (
                                    <div key={blessing.type} className="bg-[#1a1e3b] p-2 rounded">
                                        <span className="text-[#4facfe]">{blessing.type}</span>:
                                        <span className="text-gray-300"> {blessing.count}/{blessing.total}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {!walletConnected && (
                        <div className="text-center mb-10">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={connectWallet}
                                className="flex items-center justify-center bg-gradient-to-r from-[#9d71ea] to-[#4facfe] text-white px-8 py-3 rounded-md font-medium transition-all mx-auto shadow-lg hover:shadow-[#4facfe]/30"
                            >
                                <Wallet className="mr-2 w-5 h-5" />
                                Connect Wallet
                            </motion.button>
                        </div>
                    )}

                    {walletConnected && (
                        <>
                            <div className="mb-8 text-center">
                                <div className="inline-block bg-[#242952] px-6 py-3 rounded-lg border border-[#4facfe]/20">
                                    <p className="text-sm text-gray-400">Wallet Connected</p>
                                    <p className="font-medium">
                                        {USER_BALANCE.sol.toFixed(2)} SOL | {USER_BALANCE.proPass} PRO Pass
                                    </p>
                                    <button
                                        className="tooltip-button relative ml-2 text-gray-400 hover:text-[#4facfe]"
                                        onClick={() => setShowTooltip(!showTooltip)}
                                    >
                                        <Info className="w-4 h-4" />
                                        {showTooltip && (
                                            <div className="absolute top-0 left-full ml-2 bg-[#242952] text-white text-xs rounded p-2 w-48">
                                                SOL is used for transaction fees. PRO Pass is required to mint a Blessing NFT.
                                            </div>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => setShowModal(true)}
                                disabled={!hasSufficientBalance}
                                className={`relative px-8 py-4 rounded-lg font-medium text-lg transition-all shadow-lg overflow-hidden group mt-10 mx-auto block ${!hasSufficientBalance
                                        ? 'bg-gray-600 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-[#4facfe] to-[#9d71ea] hover:from-[#5fb6ff] hover:to-[#a87df0]'
                                    }`}
                            >
                                <span className="relative z-10 flex items-center justify-center">
                                    <Droplet className="mr-2" /> Reach into the Waters
                                </span>
                                <span className="block text-sm mt-1 relative z-10">Burn 1 PRO Pass</span>

                                <motion.div
                                    className="absolute inset-0 bg-[#4facfe]/10 opacity-0 group-hover:opacity-100"
                                    animate={{
                                        backgroundSize: ['100% 100%', '150% 150%'],
                                        backgroundPosition: ['center', '100% 100%'],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: 'linear',
                                    }}
                                />

                                <motion.div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-30"
                                    style={{
                                        backgroundImage: 'linear-gradient(to right, transparent, rgba(79, 172, 254, 0.2) 50%, transparent 100%)',
                                        backgroundSize: '200% 100%',
                                    }}
                                    animate={{
                                        backgroundPosition: ['0% 0%', '100% 0%'],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: 'linear',
                                    }}
                                />

                                {Array.from({ length: 10 }).map((_, i) => (
                                    <motion.div
                                        key={`button-sparkle-${i}`}
                                        className="absolute rounded-full bg-white will-change-transform-opacity"
                                        style={{
                                            width: `${Math.random() * 4 + 2}px`,
                                            height: `${Math.random() * 4 + 2}px`,
                                            top: `${Math.random() * 100}%`,
                                            left: `${Math.random() * 100}%`,
                                            opacity: 0,
                                            boxShadow: `0 0 ${Math.random() * 4 + 2}px rgba(255, 255, 255, 0.8)`,
                                        }}
                                        animate={{
                                            y: [0, -30],
                                            opacity: [0, 0.9, 0],
                                            scale: [1, 1.5],
                                        }}
                                        transition={{
                                            duration: Math.random() * 2 + 1.5,
                                            repeat: Infinity,
                                            delay: Math.random() * 3,
                                        }}
                                    />
                                ))}
                            </motion.button>
                        </>
                    )}

                    {mintResult && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-[#1a1e3b] rounded-lg p-8 mb-12 text-center border border-[#4facfe]/30 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 overflow-hidden">
                                <motion.div
                                    className="absolute top-1/2 left-1/2 w-full h-full bg-gradient-radial from-[#4facfe]/20 via-transparent to-transparent rounded-full"
                                    style={{
                                        transform: 'translate(-50%, -50%)',
                                    }}
                                    animate={{
                                        scale: [1, 1.5],
                                        opacity: [0.2, 0],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeOut",
                                    }}
                                />

                                {Array.from({ length: 20 }).map((_, i) => (
                                    <motion.div
                                        key={`blessing-sparkle-${i}`}
                                        className="absolute rounded-full will-change-transform-opacity"
                                        style={{
                                            width: `${Math.random() * 4 + 2}px`,
                                            height: `${Math.random() * 4 + 2}px`,
                                            top: `${Math.random() * 100}%`,
                                            left: `${Math.random() * 100}%`,
                                            background: Math.random() > 0.5 ? '#9d71ea' : '#4facfe',
                                            boxShadow: `0 0 ${Math.random() * 4 + 2}px ${Math.random() > 0.5 ? 'rgba(157, 113, 234, 0.8)' : 'rgba(79, 172, 254, 0.8)'
                                                }`,
                                        }}
                                        animate={{
                                            y: [0, Math.random() * -30 - 10],
                                            x: [0, Math.random() * 20 - 10],
                                            opacity: [0, 0.9, 0],
                                            scale: [1, 1.2],
                                        }}
                                        transition={{
                                            duration: Math.random() * 3 + 2,
                                            repeat: Infinity,
                                            delay: Math.random() * 2,
                                            ease: "easeOut",
                                        }}
                                    />
                                ))}
                            </div>

                            <div className="relative z-10 mb-6">
                                <Sparkles className="w-12 h-12 text-[#4facfe] mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-[#4facfe] mb-2">Blessing Received!</h3>
                                <p className="text-xl text-white mb-2">
                                    You received a <span className="text-[#4facfe]">{mintResult.blessing}</span>!
                                </p>
                                <p className="text-gray-300 mb-4">
                                    {mintResult.blessing === 'Free Mint'
                                        ? "You've been blessed with a free Parent NFT mint!"
                                        : `Your token yield increases by ${mintResult.blessing} or breeding time is reduced by ${mintResult.blessing}`}
                                </p>
                                <div className="flex justify-center gap-4 mt-6">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="bg-[#4facfe] hover:bg-[#5fb6ff] text-white px-6 py-3 rounded-md relative overflow-hidden group"
                                    >
                                        <span className="relative z-10">Apply Blessing</span>
                                        <motion.div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-30"
                                            style={{
                                                backgroundImage: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.3) 50%, transparent 100%)',
                                                backgroundSize: '200% 100%',
                                            }}
                                            animate={{
                                                backgroundPosition: ['0% 0%', '100% 0%'],
                                            }}
                                            transition={{
                                                duration: 1.5,
                                                repeat: Infinity,
                                                ease: 'linear',
                                            }}
                                        />
                                    </motion.button>

                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="bg-[#9d71ea] hover:bg-[#a87df0] text-white px-6 py-3 rounded-md relative overflow-hidden group"
                                    >
                                        <span className="relative z-10">Sell on Marketplace</span>
                                        <motion.div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-30"
                                            style={{
                                                backgroundImage: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.3) 50%, transparent 100%)',
                                                backgroundSize: '200% 100%',
                                            }}
                                            animate={{
                                                backgroundPosition: ['0% 0%', '100% 0%'],
                                            }}
                                            transition={{
                                                duration: 1.5,
                                                repeat: Infinity,
                                                ease: 'linear',
                                            }}
                                        />
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </main>

            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/80 backdrop-blur-sm p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="relative bg-[#1a1e3b] border border-[#4facfe]/30 rounded-xl p-6 max-w-md w-full shadow-2xl overflow-hidden"
                    >
                        <div className="absolute inset-0 overflow-hidden rounded-xl">
                            <motion.div
                                className="absolute -bottom-20 -left-20 w-60 h-60 bg-[#4facfe]/10 rounded-full filter blur-xl"
                                animate={{
                                    x: [-50, 50],
                                    y: [0, -40],
                                    opacity: [0.1, 0.3],
                                }}
                                transition={{
                                    duration: 10,
                                    repeat: Infinity,
                                    repeatType: "reverse",
                                }}
                            />

                            {Array.from({ length: 3 }).map((_, i) => (
                                <motion.div
                                    key={`modal-ripple-${i}`}
                                    className="absolute rounded-full border border-[#4facfe]/20 will-change-transform-opacity"
                                    style={{
                                        width: `${Math.random() * 200 + 100}px`,
                                        height: `${Math.random() * 200 + 100}px`,
                                        top: `${Math.random() * 100}%`,
                                        left: `${Math.random() * 100}%`,
                                    }}
                                    animate={{
                                        scale: [0, 2],
                                        opacity: [0.3, 0],
                                    }}
                                    transition={{
                                        duration: Math.random() * 6 + 4,
                                        repeat: Infinity,
                                        delay: Math.random() * 2,
                                        ease: "easeOut",
                                    }}
                                />
                            ))}

                            {Array.from({ length: 5 }).map((_, i) => (
                                <motion.div
                                    key={`modal-light-beam-${i}`}
                                    className="absolute bg-gradient-to-b from-[#4facfe]/30 to-transparent will-change-transform-opacity"
                                    style={{
                                        width: '20px',
                                        height: '100px',
                                        top: '0',
                                        left: `${Math.random() * 100}%`,
                                        transform: `rotate(${Math.random() * 20 - 10}deg)`,
                                        transformOrigin: 'top',
                                        filter: 'blur(8px)',
                                    }}
                                    animate={{
                                        opacity: [0.1, 0.3, 0.1],
                                        height: ['100px', '150px', '100px'],
                                    }}
                                    transition={{
                                        duration: Math.random() * 6 + 4,
                                        repeat: Infinity,
                                        delay: Math.random() * 2,
                                        ease: "easeInOut",
                                    }}
                                />
                            ))}

                            {Array.from({ length: 15 }).map((_, i) => (
                                <motion.div
                                    key={`modal-particle-${i}`}
                                    className="absolute rounded-full will-change-transform-opacity"
                                    style={{
                                        width: `${Math.random() * 4 + 2}px`,
                                        height: `${Math.random() * 4 + 2}px`,
                                        top: `${Math.random() * 100}%`,
                                        left: `${Math.random() * 100}%`,
                                        background: Math.random() > 0.5 ? '#9d71ea' : '#4facfe',
                                        boxShadow: `0 0 ${Math.random() * 3 + 1}px ${Math.random() > 0.5 ? 'rgba(157, 113, 234, 0.8)' : 'rgba(79, 172, 254, 0.8)'
                                            }`,
                                    }}
                                    animate={{
                                        y: [0, -30],
                                        opacity: [0, 0.8, 0],
                                    }}
                                    transition={{
                                        duration: Math.random() * 4 + 2,
                                        repeat: Infinity,
                                        delay: Math.random() * 2,
                                    }}
                                />
                            ))}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white z-10"
                            onClick={() => setShowModal(false)}
                        >
                            ✕
                        </motion.button>

                        <div className="text-center mb-6 relative z-10">
                            <Droplet className="w-12 h-12 text-[#4facfe] mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-[#4facfe] mb-2">
                                Confirm Blessing Mint
                            </h3>
                            <p className="text-gray-300">
                                You are about to burn 1 PRO Pass to receive a random Blessing from the Sacred Waters
                            </p>
                        </div>

                        <div className="mb-6 p-4 bg-[#242952] rounded border border-[#4facfe]/20 relative z-10">
                            <p className="text-sm text-gray-400 mb-2">Your Balance</p>
                            <p className="font-medium">
                                {USER_BALANCE.sol.toFixed(2)} SOL | {USER_BALANCE.proPass} PRO Pass
                            </p>
                            <p className="text-sm text-gray-400 mt-2">
                                After mint: {USER_BALANCE.proPass - 1} PRO Pass
                            </p>
                        </div>

                        <div className="flex space-x-4 relative z-10">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setShowModal(false)}
                                className="flex-1 px-4 py-3 bg-[#242952] hover:bg-[#2a305a] rounded transition-colors"
                            >
                                Cancel
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleMint}
                                disabled={isMinting}
                                className={`flex-1 px-4 py-3 rounded font-medium transition-colors relative overflow-hidden group ${isMinting
                                        ? 'bg-[#4facfe]/50 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-[#9d71ea] to-[#4facfe] hover:from-[#a87df0] hover:to-[#5fb6ff]'
                                    }`}
                            >
                                <span className="relative z-10">
                                    {isMinting ? (
                                        <span className="flex items-center justify-center">
                                            <svg
                                                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                ></circle>
                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                ></path>
                                            </svg>
                                            Processing...
                                        </span>
                                    ) : (
                                        'Confirm'
                                    )}
                                </span>
                                {!isMinting && (
                                    <motion.div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-30"
                                        style={{
                                            backgroundImage: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.3) 50%, transparent 100%)',
                                            backgroundSize: '200% 100%',
                                        }}
                                        animate={{
                                            backgroundPosition: ['0% 0%', '100% 0%'],
                                        }}
                                        transition={{
                                            duration: 1.5,
                                            repeat: Infinity,
                                            ease: 'linear',
                                        }}
                                    />
                                )}
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            )}

            <footer className="relative z-10 border-t border-[#2a305a] py-8 mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h3 className="text-lg font-semibold text-[#4facfe] mb-2">Sacred Waters</h3>
                        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
                            The ancient source of mystical blessings. Burn a PRO Pass to receive your boon.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default SacredWaters;