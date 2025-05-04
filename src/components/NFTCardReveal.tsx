import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { gsap } from 'gsap';
import KingErebus from '../images/Voidbeast_Kings/KingErebus.png';
import aquaSound from '../images/aquaSound.mp3';
import backgroundGif from '../images/backgroundGif.gif';
import stream from "../images/stream.mp3"
import calm from "../images/calm.mp3"
import image10 from "../images/Blessing/10.png"
import image20 from "../images/Blessing/20.png"
import image30 from "../images/Blessing/30.png"
import image40 from "../images/Blessing/40.png"
import image50 from "../images/Blessing/50.png"
import image75 from "../images/Blessing/75.png"
import image100 from "../images/Blessing/100.png"
import imageFree from "../images/Blessing/FreeMint.png"

const blessintImages = [
    image10,
    image20,
    image30,
    image40,
    image50,
    image75,
    image100,
    imageFree,
]

interface NFTCardRevealProps {
    blessing: string;
    blessingType: number;
    onClose: () => void;
}

const NFTCardReveal: React.FC<NFTCardRevealProps> = ({
    blessing,
    blessingType = 0,
    onClose,
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const rippleRefs = useRef<HTMLDivElement[]>([]);
    const particlesRef = useRef<HTMLDivElement[]>([]);
    const glowRef = useRef<HTMLDivElement>(null);
    const lightRayRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const backgroundGlowRef = useRef<HTMLDivElement>(null);
    const flareRefs = useRef<HTMLDivElement[]>([]);
    const sparkleRefs = useRef<HTMLDivElement[]>([]);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const gifRef = useRef<HTMLImageElement>(null); // For Option 1
    const [showGif, setShowGif] = useState(true); // For Option 1
    const [gifError, setGifError] = useState(false); // Handle GIF load failure

    useEffect(() => {
        console.log('NFTCardReveal mounted');
        console.log('Refs:', { cardRef: cardRef.current, gifRef: gifRef.current });

        if (!cardRef.current) {
            console.error('Card ref is null');
            return;
        }

        // Initialize Audio
        audioRef.current = new Audio(calm);
        // Fallback: Hosted sound URL (uncomment for testing)
        // audioRef.current = new Audio('https://freesound.org/data/previews/614/614095_2281047-lq.mp3');
        audioRef.current.volume = 0.5;
        audioRef.current.play().catch((error) => {
            console.warn('Audio playback failed:', error.message);
            console.log('Audio may require user interaction due to browser autoplay policies.');
        });

        // GSAP Animation Timeline
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Initial Setup
        gsap.set(cardRef.current, { scale: 0, opacity: 0, rotationX: 90 });
        gsap.set(rippleRefs.current, { scale: 0, opacity: 0.5 });
        gsap.set(glowRef.current, { opacity: 0 });
        gsap.set(lightRayRef.current, { x: '-100%', opacity: 0 });
        gsap.set(textRef.current, { opacity: 0, y: 20 });
        gsap.set(particlesRef.current, { scale: 0, opacity: 0 });
        gsap.set(backgroundGlowRef.current, { scale: 0, opacity: 0 });
        gsap.set(flareRefs.current, { scale: 0, opacity: 0 });
        gsap.set(sparkleRefs.current, { opacity: 0 });

        // **** Option 1: GIF Plays Before Card Appears ****
        if (showGif && gifRef.current) {
            gsap.set(gifRef.current, { opacity: 1 });
            gsap.to(gifRef.current, {
                opacity: 0,
                duration: 0.5,
                delay: 2,
                ease: 'power2.out',
                onComplete: () => {
                    setShowGif(false); // Hide GIF
                    // Start card animations
                    tl
                        // 1. Background Glow Pulse
                        .to(backgroundGlowRef.current, {
                            scale: 2,
                            opacity: 0.3,
                            duration: 2,
                            ease: 'power2.out',
                            repeat: 1,
                            yoyo: true,
                        })
                        // 2. Multiple Ripple Effects
                        .to(
                            rippleRefs.current,
                            {
                                scale: 10,
                                opacity: 0,
                                duration: 1.8,
                                stagger: 0.2,
                                ease: 'power2.out',
                            },
                            '-=1.8'
                        )
                        // 3. Card Fade-In and Scale
                        .to(
                            cardRef.current,
                            {
                                scale: 1,
                                opacity: 1,
                                rotationX: 0,
                                duration: 1.4,
                                ease: 'elastic.out(1, 0.5)',
                            },
                            '-=1.2'
                        )
                        // 4. Glowing Border
                        .to(
                            glowRef.current,
                            {
                                opacity: 0.9,
                                duration: 1,
                                repeat: 4,
                                yoyo: true,
                                ease: 'sine.inOut',
                            },
                            '-=0.8'
                        )
                        // 5. Particle Burst
                        .to(
                            particlesRef.current,
                            {
                                scale: 1,
                                opacity: 0.8,
                                stagger: 0.03,
                                duration: 1,
                                ease: 'power2.out',
                                onComplete: () => {
                                    gsap.to(particlesRef.current, {
                                        opacity: 0,
                                        y: () => gsap.utils.random(-70, 70),
                                        x: () => gsap.utils.random(-70, 70),
                                        duration: 1.2,
                                        stagger: 0.03,
                                        ease: 'power1.in',
                                    });
                                },
                            },
                            '-=1'
                        )
                        // 6. Light Ray Sweep
                        .to(
                            lightRayRef.current,
                            {
                                x: '100%',
                                opacity: 0.6,
                                duration: 1.2,
                                ease: 'power2.inOut',
                            },
                            '-=0.8'
                        )
                        // 7. Lens Flares
                        .to(
                            flareRefs.current,
                            {
                                scale: 1,
                                opacity: 0.5,
                                rotate: () => gsap.utils.random(-45, 45),
                                duration: 0.8,
                                stagger: 0.1,
                                ease: 'power2.out',
                                onComplete: () => {
                                    gsap.to(flareRefs.current, {
                                        opacity: 0,
                                        duration: 0.5,
                                        ease: 'power1.in',
                                    });
                                },
                            },
                            '-=0.6'
                        )
                        // 8. Card Tilt and Bounce
                        .to(
                            cardRef.current,
                            {
                                rotationX: 10,
                                rotationY: 10,
                                duration: 0.4,
                                ease: 'power2.out',
                            },
                            '+=0.2'
                        )
                        .to(
                            cardRef.current,
                            {
                                rotationX: 0,
                                rotationY: 0,
                                scale: 1.05,
                                duration: 0.4,
                                ease: 'back.out(1.7)',
                            },
                            '-=0.2'
                        )
                        .to(
                            cardRef.current,
                            {
                                scale: 1,
                                duration: 0.3,
                                ease: 'power2.in',
                            }
                        )
                        // 9. Blessing Text Fade-In
                        .to(
                            textRef.current,
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.8,
                                ease: 'power3.out',
                            },
                            '-=0.4'
                        )
                        // 10. Sparkle Effects
                        .to(
                            sparkleRefs.current,
                            {
                                opacity: 0.9,
                                duration: 0.5,
                                stagger: 0.1,
                                ease: 'power2.out',
                                onComplete: () => {
                                    gsap.to(sparkleRefs.current, {
                                        opacity: 0,
                                        duration: 0.5,
                                        repeat: 2,
                                        yoyo: true,
                                        stagger: 0.1,
                                        ease: 'sine.inOut',
                                    });
                                },
                            },
                            '-=0.4'
                        )
                        // 11. Final Shake and Glow
                        .to(
                            cardRef.current,
                            {
                                x: () => gsap.utils.random(-12, 12),
                                y: () => gsap.utils.random(-12, 12),
                                rotation: () => gsap.utils.random(-6, 6),
                                duration: 0.15,
                                repeat: 4,
                                yoyo: true,
                                ease: 'power1.inOut',
                            },
                            '+=0.2'
                        )
                        .to(
                            glowRef.current,
                            {
                                opacity: 0.4,
                                duration: 1.2,
                                repeat: -1,
                                yoyo: true,
                                ease: 'sine.inOut',
                            },
                            '-=0.6'
                        );
                },
            });
        } else {
            // **** Option 2: GIF Plays Behind Card ****
            // Start card animations immediately
            tl
                // 1. Background Glow Pulse
                .to(backgroundGlowRef.current, {
                    scale: 2,
                    opacity: 0.3,
                    duration: 2,
                    ease: 'power2.out',
                    repeat: 1,
                    yoyo: true,
                })
                // 2. Multiple Ripple Effects
                .to(
                    rippleRefs.current,
                    {
                        scale: 10,
                        opacity: 0,
                        duration: 1.8,
                        stagger: 0.2,
                        ease: 'power2.out',
                    },
                    '-=1.8'
                )
                // 3. Card Fade-In and Scale
                .to(
                    cardRef.current,
                    {
                        scale: 1,
                        opacity: 1,
                        rotationX: 0,
                        duration: 1.4,
                        ease: 'elastic.out(1, 0.5)',
                    },
                    '-=1.2'
                )
                // 4. Glowing Border
                .to(
                    glowRef.current,
                    {
                        opacity: 0.9,
                        duration: 1,
                        repeat: 4,
                        yoyo: true,
                        ease: 'sine.inOut',
                    },
                    '-=0.8'
                )
                // 5. Particle Burst
                .to(
                    particlesRef.current,
                    {
                        scale: 1,
                        opacity: 0.8,
                        stagger: 0.03,
                        duration: 1,
                        ease: 'power2.out',
                        onComplete: () => {
                            gsap.to(particlesRef.current, {
                                opacity: 0,
                                y: () => gsap.utils.random(-70, 70),
                                x: () => gsap.utils.random(-70, 70),
                                duration: 1.2,
                                stagger: 0.03,
                                ease: 'power1.in',
                            });
                        },
                    },
                    '-=1'
                )
                // 6. Light Ray Sweep
                .to(
                    lightRayRef.current,
                    {
                        x: '100%',
                        opacity: 0.6,
                        duration: 1.2,
                        ease: 'power2.inOut',
                    },
                    '-=0.8'
                )
                // 7. Lens Flares
                .to(
                    flareRefs.current,
                    {
                        scale: 1,
                        opacity: 0.5,
                        rotate: () => gsap.utils.random(-45, 45),
                        duration: 0.8,
                        stagger: 0.1,
                        ease: 'power2.out',
                        onComplete: () => {
                            gsap.to(flareRefs.current, {
                                opacity: 0,
                                duration: 0.5,
                                ease: 'power1.in',
                            });
                        },
                    },
                    '-=0.6'
                )
                // 8. Card Tilt and Bounce
                .to(
                    cardRef.current,
                    {
                        rotationX: 10,
                        rotationY: 10,
                        duration: 0.4,
                        ease: 'power2.out',
                    },
                    '+=0.2'
                )
                .to(
                    cardRef.current,
                    {
                        rotationX: 0,
                        rotationY: 0,
                        scale: 1.05,
                        duration: 0.4,
                        ease: 'back.out(1.7)',
                    },
                    '-=0.2'
                )
                .to(
                    cardRef.current,
                    {
                        scale: 1,
                        duration: 0.3,
                        ease: 'power2.in',
                    }
                )
                // 9. Blessing Text Fade-In
                .to(
                    textRef.current,
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                    },
                    '-=0.4'
                )
                // 10. Sparkle Effects
                .to(
                    sparkleRefs.current,
                    {
                        opacity: 0.9,
                        duration: 0.5,
                        stagger: 0.1,
                        ease: 'power2.out',
                        onComplete: () => {
                            gsap.to(sparkleRefs.current, {
                                opacity: 0,
                                duration: 0.5,
                                repeat: 2,
                                yoyo: true,
                                stagger: 0.1,
                                ease: 'sine.inOut',
                            });
                        },
                    },
                    '-=0.4'
                )
                // 11. Final Shake and Glow
                .to(
                    cardRef.current,
                    {
                        x: () => gsap.utils.random(-12, 12),
                        y: () => gsap.utils.random(-12, 12),
                        rotation: () => gsap.utils.random(-6, 6),
                        duration: 0.15,
                        repeat: 4,
                        yoyo: true,
                        ease: 'power1.inOut',
                    },
                    '+=0.2'
                )
                .to(
                    glowRef.current,
                    {
                        opacity: 0.4,
                        duration: 1.2,
                        repeat: -1,
                        yoyo: true,
                        ease: 'sine.inOut',
                    },
                    '-=0.6'
                );
        }

        // Cleanup on unmount
        return () => {
            console.log('NFTCardReveal unmounted');
            tl.kill();
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        };
    }, [showGif]);

    return (
        <div
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm p-4 sm:p-6 pt-16 overflow-y-auto"
            style={{ paddingTop: 'calc(4rem + env(safe-area-inset-top))' }}
        >
            {/* **** Option 2: GIF Background Behind Card **** */}
            <img
                src={backgroundGif}
                // Fallback: Hosted GIF URL (uncomment for testing)
                // src={gifError ? fallbackImage : 'https://media.giphy.com/media/l0Iyl55kTeh71nTWw/giphy.gif'}
                alt="Background animation"
                className="absolute inset-0 z-0 w-full h-full object-cover"
                style={{ opacity: 0.6 }} // Slightly brighter than before
                onError={() => {
                    console.error('Failed to load GIF, using fallback image');
                    setGifError(true);
                }}
            />

            {/* **** Option 1: GIF Plays Before Card Appears **** */}
            {showGif && (
                <img
                    ref={gifRef}
                    src={backgroundGif}
                    // Fallback: Hosted GIF URL
                    // src={gifError ? fallbackImage : 'https://media.giphy.com/media/l0Iyl55kTeh71nTWw/giphy.gif'}
                    alt="Intro animation"
                    className="absolute inset-0 z-10 w-full h-full object-cover"
                    onError={() => {
                        console.error('Failed to load GIF, using fallback image');
                        setGifError(true);
                    }}
                />
            )}

            {/* Background Glow */}
            <div
                ref={backgroundGlowRef}
                className="absolute inset-0 bg-gradient-radial from-[#4facfe]/20 to-transparent z-5"
            />

            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md inline-block z-20 max-h-[70%]">
                {/* NFT Card */}
                <div
                    ref={cardRef}
                    className="relative bg-[#1a1e3b] rounded-xl p-1.5 sm:p-2.5 border border-[#4facfe]/30 shadow-2xl transform-gpu"
                    style={{ transformStyle: 'preserve-3d', display: 'inline-block' }}
                >
                    {/* Close Button */}
                    <button
                        onClick={() => {
                            console.log('Close button clicked');
                            onClose();
                        }}
                        className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 text-gray-300 hover:text-white z-20"
                    >
                        <X className="w-4 sm:w-5 h-4 sm:h-5" />
                    </button>

                    {/* Multiple Ripple Effects */}
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div
                            key={`ripple-${i}`}
                            ref={(el) => {
                                if (el) rippleRefs.current[i] = el;
                            }}
                            className="absolute top-1/2 left-1/2 w-11 sm:w-14 h-11 sm:h-14 bg-[#4facfe]/30 rounded-full transform -translate-x-1/2 -translate-y-1/2"
                            style={{ opacity: 0.5 - i * 0.1 }}
                        />
                    ))}

                    {/* Glowing Border */}
                    <div
                        ref={glowRef}
                        className="absolute inset-0 rounded-xl shadow-[0_0_18px_rgba(79,172,254,0.7)] sm:shadow-[0_0_22px_rgba(79,172,254,0.7)] mix-blend-screen"
                    />

                    {/* Light Ray Sweep */}
                    <div
                        ref={lightRayRef}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#4facfe]/60 to-transparent mix-blend-screen"
                    />

                    {/* Card Content */}
                    <div className="relative z-10 backface-hidden">
                        <img
                            src={blessintImages[blessingType]}
                            alt="NFT"
                            className="w-full rounded-lg mb-1.5 sm:mb-2.5"
                            style={{ maxWidth: '100%', height: 'auto' }}
                            onError={() => console.error('Failed to load image:', blessintImages[blessingType])}
                        />
                        <div ref={textRef} className="text-center">
                            <h3 className="text-sm sm:text-lg md:text-xl font-bold text-[#4facfe] mb-1 sm:mb-1.5">
                                Blessing Minted!
                            </h3>
                            <p className="text-xs sm:text-sm md:text-base text-white">
                                You received: <span className="text-[#9d71ea]">{blessing}</span>
                            </p>
                        </div>
                    </div>

                    {/* Particles */}
                    {Array.from({ length: 30 }).map((_, i) => (
                        <div
                            key={`particle-${i}`}
                            ref={(el) => {
                                if (el) particlesRef.current[i] = el;
                            }}
                            className="absolute rounded-full"
                            style={{
                                width: `${Math.random() * 1.8 + 0.9}px`,
                                height: `${Math.random() * 1.8 + 0.9}px`,
                                background: i % 3 === 0 ? '#4facfe' : i % 3 === 1 ? '#9d71ea' : '#ffffff',
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                boxShadow: `0 0 3.6px sm:0_0_4.5px ${i % 3 === 0
                                    ? 'rgba(79,172,254,0.9)'
                                    : i % 3 === 1
                                        ? 'rgba(157,113,234,0.9)'
                                        : 'rgba(255,255,255,0.9)'
                                    }`,
                                willChange: 'transform, opacity',
                            }}
                        />
                    ))}

                    {/* Lens Flares */}
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div
                            key={`flare-${i}`}
                            ref={(el) => {
                                if (el) flareRefs.current[i] = el;
                            }}
                            className="absolute w-1.8 sm:w-2 h-18 sm:h-22 md:h-29 bg-gradient-to-b from-[#4facfe]/80 to-transparent"
                            style={{
                                top: '50%',
                                left: '50%',
                                transform: `translate(-50%, -50%) rotate(${i * 72}deg)`,
                                transformOrigin: 'center',
                                filter: 'blur(1.8px) sm:blur(2.7px)',
                                willChange: 'transform, opacity',
                            }}
                        />
                    ))}

                    {/* Sparkles */}
                    {Array.from({ length: 10 }).map((_, i) => (
                        <div
                            key={`sparkle-${i}`}
                            ref={(el) => {
                                if (el) sparkleRefs.current[i] = el;
                            }}
                            className="absolute w-1.8 sm:w-2.7 h-1.8 sm:h-2.7 rounded-full bg-white"
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                boxShadow: '0 0 3.6px sm:0_0_5.4px rgba(255,255,255,0.9)',
                                willChange: 'opacity',
                            }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NFTCardReveal;