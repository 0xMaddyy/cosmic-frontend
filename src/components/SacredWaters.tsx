import React, { useState, useEffect } from 'react';
import { Droplet, Wallet, Info, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';


type BlessingType = '10%' | '20%' | '30%' | '40%' | '50%' | '75%' | '100%' | 'Free Mint';
type MintMode = 'parent' | 'blessing';

interface BlessingDistribution {
    type: BlessingType;
    count: number;
    total: number;
}

const SacredWaters = () => {

    const [walletConnected, setWalletConnected] = useState(false);
    const [mintMode, setMintMode] = useState<MintMode>('parent');
    const [showTooltip, setShowTooltip] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showBlessingDetails, setShowBlessingDetails] = useState(false);
    const [selectedBlessing, setSelectedBlessing] = useState<BlessingType | ''>('');

    const [mintResult, setMintResult] = useState<{
        type: MintMode;
        nftType?: 'Cosmic Capybara' | 'Voidbeast';
        crays?: string;
        blessing?: BlessingType;
    } | null>(null);


    const [errorMessage, setErrorMessage] = useState('');
    const [isMinting, setIsMinting] = useState(false);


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
        parent: {
            cosmic: 1209,
            voidbeast: 1209,
            total: 6666
        },
        blessing: {
            minted: BLESSING_DISTRIBUTION.reduce((sum, b) => sum + b.count, 0),
            total: BLESSING_DISTRIBUTION.reduce((sum, b) => sum + b.total, 0)
        }
    };

    const USER_BALANCE = {
        sol: 5.23,
        proPass: 2,
    };


    const connectWallet = () => {

    };

    const handleMint = () => {
        setIsMinting(true);

    };

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (!target.closest('.tooltip-button')) setShowTooltip(false);
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const hasSufficientBalance = mintMode === 'parent'
        ? USER_BALANCE.sol >= 1
        : USER_BALANCE.proPass >= 1;

    const availableBlessings = BLESSING_DISTRIBUTION
        .filter(b => b.count < b.total)
        .map(b => b.type);

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0a0e2a] to-[#131629] text-white relative overflow-hidden">

            <div className="absolute inset-0 overflow-hidden pointer-events-none">

                <div className="absolute inset-0 bg-[url('/water-texture.png')] opacity-10" />

                {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full bg-[#9d71ea] opacity-10"
                        style={{
                            width: `${Math.random() * 6 + 2}px`,
                            height: `${Math.random() * 6 + 2}px`,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.1, 0.3, 0.1],
                        }}
                        transition={{
                            duration: Math.random() * 10 + 5,
                            repeat: Infinity,
                            delay: Math.random() * 5,
                        }}
                    />
                ))}
            </div>


            <header className="fixed top-10 mt-5 b-5 left-0 w-full ">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <a href="/dashboard" className="text-[#9d71ea] font-semibold hover:underline flex items-center">
                        Back to Dashboard
                    </a>

                </div>
            </header>


            <main className="pt-24 mt-5 pb-12 relative z-10">
                {/* Hero Section */}
                <div className="text-center mb-16 px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl font-bold mb-4 bg-gradient-to-r from-[#9d71ea] to-[#4facfe] inline-block text-transparent bg-clip-text"
                    >
                        Sacred Waters
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300 max-w-3xl mx-auto"
                    >
                        Reach into the Sacred Waters to Choose Your Path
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
                                <h2 className="text-3xl font-serif font-semibold text-center text-[#4facfe] mb-6 tracking-wide">
                                    Welcome to the Sacred Waters
                                </h2>
                                <p className="text-lg text-gray-300 text-center max-w-2xl mx-auto mb-8 leading-relaxed">
                                    The ancient source from which all Cosmic Capybaras and Voidbeasts are born.
                                    Here you choose your path and shape your destiny within the mystical depths.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

                                    <motion.div
                                        whileHover={{ y: -5 }}
                                        className="bg-[#242952]/50 rounded-lg p-6 flex items-start space-x-4 hover:bg-[#242952]/80 transition-all duration-200 border border-[#9d71ea]/20"
                                    >
                                        <Droplet className="w-8 h-8 text-[#9d71ea] flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="text-xl font-semibold text-white mb-2">Parent Mint</h3>
                                            <p className="text-gray-300 text-sm leading-relaxed">
                                                Mint a Parent NFT for <span className="font-bold text-[#4facfe]">1 SOL</span>.
                                                Only 6,666 available (3,333 Cosmic Capybaras & 3,333 Voidbeasts).
                                                Early minters earn higher $CRAYS via our bonding curve.
                                            </p>
                                        </div>
                                    </motion.div>


                                    <motion.div
                                        whileHover={{ y: -5 }}
                                        className="bg-[#242952]/50 rounded-lg p-6 flex items-start space-x-4 hover:bg-[#242952]/80 transition-all duration-200 border border-[#4facfe]/20"
                                    >
                                        <Sparkles className="w-8 h-8 text-[#4facfe] flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="text-xl font-semibold text-white mb-2">Blessing Mint</h3>
                                            <p className="text-gray-300 text-sm leading-relaxed">
                                                Burn <span className="font-bold text-[#9d71ea]">1 PRO Pass</span> to mint a Blessing NFT.
                                                Blessings boost token rewards (10%-100%) or reduce breeding time.
                                                Rare chance for a Free Parent Mint!
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>

                                <p className="text-center text-gray-300 text-base max-w-3xl mx-auto leading-relaxed">
                                    Enhance your Parent Mint by applying a Blessing for greater rewards.
                                    Embrace the magic of the Sacred Waters, where creation and destiny converge.
                                </p>
                            </div>
                        </div>
                    </motion.div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                        <div className="bg-[#242952] rounded-lg p-6 text-center border border-[#9d71ea]/20">
                            <p className="text-sm text-gray-400 mb-2">Parent NFTs Minted</p>
                            <p className="text-3xl font-bold text-[#9d71ea]">
                                {MINT_COUNTS.parent.cosmic + MINT_COUNTS.parent.voidbeast}
                                <span className="text-gray-400 text-xl"> / {MINT_COUNTS.parent.total}</span>
                            </p>
                            <div className="flex justify-center gap-4 mt-2">
                                <span className="text-sm text-[#9d71ea]">
                                    Cosmic: {MINT_COUNTS.parent.cosmic}/3,333
                                </span>
                                <span className="text-sm text-[#4facfe]">
                                    Voidbeast: {MINT_COUNTS.parent.voidbeast}/3,333
                                </span>
                            </div>
                        </div>

                        <div className="bg-[#242952] rounded-lg p-6 text-center border border-[#4facfe]/20">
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
                                </div>
                            </div>


                            <div className="flex justify-center mb-10">
                                <div className="inline-flex rounded-md p-1 bg-[#242952] border border-[#2a305a]">
                                    <motion.button
                                        whileHover={{ scale: 1.03 }}
                                        onClick={() => setMintMode('parent')}
                                        className={`px-6 py-3 rounded font-medium transition-colors ${mintMode === 'parent'
                                            ? 'bg-gradient-to-r from-[#9d71ea] to-[#4facfe] text-white'
                                            : 'text-gray-300 hover:text-white'
                                            }`}
                                    >
                                        Parent Mint
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.03 }}
                                        onClick={() => setMintMode('blessing')}
                                        className={`px-6 py-3 rounded font-medium transition-colors ${mintMode === 'blessing'
                                            ? 'bg-gradient-to-r from-[#4facfe] to-[#9d71ea] text-white'
                                            : 'text-gray-300 hover:text-white'
                                            }`}
                                    >
                                        Blessing Mint
                                    </motion.button>
                                </div>
                            </div>

                            {mintMode === 'parent' ? (
                                <div className="text-center">
                                    <div className="mb-8">
                                        <p className="mb-3 text-lg">
                                            Cost: <span className="font-bold text-[#9d71ea]">1 SOL</span>
                                        </p>

                                        {USER_BALANCE.proPass > 0 && (
                                            <div className="relative inline-block mb-4">
                                                <select
                                                    value={selectedBlessing}
                                                    onChange={(e) => setSelectedBlessing(e.target.value as BlessingType)}
                                                    className="bg-[#242952] text-gray-300 px-4 py-2 rounded border border-[#4facfe]/30 focus:outline-none focus:ring-2 focus:ring-[#4facfe]"
                                                >
                                                    <option value="">No Blessing</option>
                                                    {availableBlessings.map((blessing) => (
                                                        <option key={blessing} value={blessing}>
                                                            Apply {blessing} Blessing
                                                        </option>
                                                    ))}
                                                </select>
                                                {selectedBlessing && (
                                                    <p className="text-sm text-gray-400 mt-2">
                                                        Applying a {selectedBlessing} bonus to your $CRAYS allocation
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => setShowModal(true)}
                                        disabled={!hasSufficientBalance}
                                        className={`relative px-8 py-4 rounded-lg font-medium text-lg transition-all shadow-lg overflow-hidden group ${!hasSufficientBalance
                                            ? 'bg-gray-600 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-[#9d71ea] to-[#4facfe] hover:from-[#a87df0] hover:to-[#5fb6ff]'
                                            }`}
                                    >
                                        <span className="relative z-10">Mint Parent NFT</span>
                                        <span className="block text-sm mt-1">1 SOL</span>
                                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full text-white opacity-0 group-hover:opacity-10 transition-opacity" />
                                    </motion.button>

                                    {!hasSufficientBalance && (
                                        <p className="text-red-400 mt-4">Insufficient SOL balance (1 SOL required)</p>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center">
                                    <div className="mb-8">
                                        <p className="mb-3 text-lg">
                                            Cost: <span className="font-bold text-[#4facfe]">Burn 1 PRO Pass</span>
                                        </p>

                                        <div className="bg-[#242952] p-4 rounded-lg border border-[#4facfe]/20 max-w-md mx-auto">
                                            <p className="text-gray-300 text-sm mb-2">
                                                PRO Pass holders can burn 1 pass to receive a random Blessing:
                                            </p>
                                            <ul className="text-xs text-gray-400 space-y-1">
                                                <li>• 10%-100% increased token rewards</li>
                                                <li>• Reduced breeding time</li>
                                                <li>• Rare chance for Free Parent Mint</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => setShowModal(true)}
                                        disabled={!hasSufficientBalance}
                                        className={`relative px-8 py-4 rounded-lg font-medium text-lg transition-all shadow-lg overflow-hidden group ${!hasSufficientBalance
                                            ? 'bg-gray-600 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-[#4facfe] to-[#9d71ea] hover:from-[#5fb6ff] hover:to-[#a87df0]'
                                            }`}
                                    >
                                        <span className="relative z-10">Reach into the Sacred Waters</span>
                                        <span className="block text-sm mt-1">Burn 1 PRO Pass</span>
                                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <Droplet className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full text-white opacity-0 group-hover:opacity-10 transition-opacity" />
                                    </motion.button>

                                    {!hasSufficientBalance && (
                                        <p className="text-red-400 mt-4">No PRO Pass available</p>
                                    )}
                                </div>
                            )}
                        </>
                    )}

                    {mintResult && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-[#1a1e3b] rounded-lg p-8 mb-12 text-center border border-[#4facfe]/30"
                        >
                            <div className="mb-6">
                                <Sparkles className="w-12 h-12 text-[#4facfe] mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-[#4facfe] mb-2">Mint Successful!</h3>

                                {mintResult.type === 'parent' ? (
                                    <>
                                        <p className="text-xl text-white mb-2">
                                            You minted a <span className="text-[#9d71ea]">{mintResult.nftType}</span>!
                                        </p>
                                        <p className="text-gray-300 mb-4">
                                            $CRAYS Allocation: <span className="text-[#4facfe] font-bold">{mintResult.crays}</span>
                                            {mintResult.blessing && (
                                                <span className="block text-sm text-gray-400 mt-1">
                                                    (Includes {mintResult.blessing} Blessing bonus)
                                                </span>
                                            )}
                                        </p>
                                        <div className="flex justify-center gap-4 mt-6">
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="bg-[#9d71ea] hover:bg-[#a87df0] text-white px-6 py-3 rounded-md"
                                            >
                                                View in Dashboard
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="bg-[#4facfe] hover:bg-[#5fb6ff] text-white px-6 py-3 rounded-md"
                                            >
                                                Stake for Rewards
                                            </motion.button>
                                        </div>
                                    </>
                                ) : (
                                    <>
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
                                                className="bg-[#4facfe] hover:bg-[#5fb6ff] text-white px-6 py-3 rounded-md"
                                            >
                                                Apply Blessing
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="bg-[#9d71ea] hover:bg-[#a87df0] text-white px-6 py-3 rounded-md"
                                            >
                                                Sell on Marketplace
                                            </motion.button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    )}
                </div>
            </main>


            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-75 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-[#1a1e3b] border border-[#4facfe]/30 rounded-lg p-6 max-w-md w-full relative"
                    >
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                            onClick={() => setShowModal(false)}
                        >
                            ✕
                        </motion.button>

                        <div className="text-center mb-6">
                            <Droplet className="w-12 h-12 text-[#4facfe] mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-[#4facfe] mb-2">
                                {mintMode === 'parent' ? 'Confirm Parent Mint' : 'Confirm Blessing Mint'}
                            </h3>
                            <p className="text-gray-300">
                                {mintMode === 'parent'
                                    ? `You are about to mint a Parent NFT for 1 SOL.${selectedBlessing ? ` A ${selectedBlessing} Blessing will be applied.` : ''
                                    }`
                                    : 'You are about to burn 1 PRO Pass to receive a random Blessing from the Sacred Waters.'}
                            </p>
                        </div>

                        <div className="mb-6 p-4 bg-[#242952] rounded border border-[#4facfe]/20">
                            <p className="text-sm text-gray-400 mb-2">Your Balance</p>
                            <p className="font-medium">
                                {USER_BALANCE.sol.toFixed(2)} SOL | {USER_BALANCE.proPass} PRO Pass
                            </p>
                            <p className="text-sm text-gray-400 mt-2">
                                After mint:
                                {mintMode === 'parent'
                                    ? ` ${(USER_BALANCE.sol - 1).toFixed(2)} SOL`
                                    : ` ${USER_BALANCE.proPass - 1} PRO Pass`}
                            </p>
                        </div>

                        <div className="flex space-x-4">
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
                                className={`flex-1 px-4 py-3 rounded font-medium transition-colors ${isMinting
                                    ? 'bg-[#4facfe]/50 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-[#9d71ea] to-[#4facfe] hover:from-[#a87df0] hover:to-[#5fb6ff]'
                                    }`}
                            >
                                {isMinting ? (
                                    <span className="flex items-center justify-center">
                                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Processing...
                                    </span>
                                ) : (
                                    'Confirm'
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
                            The ancient source from which all Cosmic Capybaras and Voidbeasts are born.
                            Choose your path and shape your destiny.
                        </p>
                        <div className="flex justify-center gap-6 mt-6">
                            <a href="#" className="text-gray-400 hover:text-[#9d71ea] transition-colors">Terms</a>
                            <a href="#" className="text-gray-400 hover:text-[#4facfe] transition-colors">Privacy</a>
                            <a href="#" className="text-gray-400 hover:text-[#9d71ea] transition-colors">Docs</a>
                            <a href="#" className="text-gray-400 hover:text-[#4facfe] transition-colors">Discord</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default SacredWaters;