import { useEffect, useState } from 'react';

export const AnimatedCharacter = () => {
  const [animationPhase, setAnimationPhase] = useState<'idle' | 'basicHoop' | 'waistHoop' | 'armHoop' | 'legHoop' | 'finale'>('idle');
  const [isVisible, setIsVisible] = useState(false);
  const [hoopRotation, setHoopRotation] = useState(0);
  const [bodyRotation, setBodyRotation] = useState(0);
  const [armPosition, setArmPosition] = useState(0);

  useEffect(() => {
    // Start animation after a delay
    const startTimer = setTimeout(() => {
      setIsVisible(true);
      setAnimationPhase('basicHoop');
      startHoopTricks();
    }, 2000);

    return () => clearTimeout(startTimer);
  }, []);

  const startHoopTricks = () => {
    // Basic waist hooping (3 seconds)
    setTimeout(() => {
      setAnimationPhase('waistHoop');
    }, 3000);
    
    // Arm hooping (3 seconds)
    setTimeout(() => {
      setAnimationPhase('armHoop');
    }, 6000);
    
    // Leg hooping (3 seconds)
    setTimeout(() => {
      setAnimationPhase('legHoop');
    }, 9000);
    
    // Finale (3 seconds)
    setTimeout(() => {
      setAnimationPhase('finale');
    }, 12000);
  };

  useEffect(() => {
    const animate = () => {
      const now = performance.now() * 0.003; // Slow down the animation
      
      // Continuous hoop rotation
      setHoopRotation(now * 180); // 180 degrees per second
      
      // Body movement based on current trick
      switch (animationPhase) {
        case 'basicHoop':
          setBodyRotation(Math.sin(now * 2) * 5); // Gentle sway
          setArmPosition(Math.sin(now * 3) * 10); // Subtle arm movement
          break;
        case 'waistHoop':
          setBodyRotation(Math.sin(now * 4) * 8); // More pronounced waist movement
          setArmPosition(Math.sin(now * 2) * 15); // Arms up for balance
          break;
        case 'armHoop':
          setBodyRotation(Math.sin(now * 3) * 3); // Less body movement
          setArmPosition(Math.sin(now * 6) * 25); // Dramatic arm movement
          break;
        case 'legHoop':
          setBodyRotation(Math.sin(now * 2) * 6); // Steady body
          setArmPosition(Math.sin(now * 4) * 20); // Arms for balance
          break;
        case 'finale':
          setBodyRotation(Math.sin(now * 5) * 12); // Dramatic finale
          setArmPosition(Math.sin(now * 8) * 30); // Big arm movements
          break;
      }
      
      requestAnimationFrame(animate);
    };
    
    if (isVisible) {
      requestAnimationFrame(animate);
    }
  }, [isVisible, animationPhase]);

  const getCharacterStyle = () => {
    return {
      position: 'fixed' as const,
      left: '50%',
      top: '50%',
      transform: `translate(-50%, -50%) rotate(${bodyRotation}deg)`,
      zIndex: 1000,
      opacity: isVisible ? 1 : 0,
      transition: 'opacity 0.5s ease',
    };
  };

  const getHoopStyle = () => {
    return {
      position: 'fixed' as const,
      left: '50%',
      top: '50%',
      transform: `translate(-50%, -50%) rotate(${hoopRotation}deg)`,
      zIndex: 1001,
      opacity: isVisible ? 1 : 0,
    };
  };

  const getHoopPosition = () => {
    switch (animationPhase) {
      case 'basicHoop':
      case 'waistHoop':
        return { x: 0, y: 0, size: 120 }; // Waist level
      case 'armHoop':
        return { x: 0, y: -30, size: 100 }; // Higher up
      case 'legHoop':
        return { x: 0, y: 20, size: 110 }; // Lower
      case 'finale':
        return { x: 0, y: -10, size: 130 }; // Slightly higher
      default:
        return { x: 0, y: 0, size: 120 };
    }
  };

  const hoopPos = getHoopPosition();

  return (
    <>
      {/* Hula Hoop */}
      <div
        className="pointer-events-none"
        style={{
          ...getHoopStyle(),
          transform: `translate(-50%, -50%) translateY(${hoopPos.y}px) rotate(${hoopRotation}deg)`,
        }}
      >
        <div 
          className="border-4 border-primary rounded-full shadow-lg"
          style={{ 
            width: hoopPos.size, 
            height: hoopPos.size,
            borderColor: animationPhase === 'finale' ? '#ff6b6b' : '#c084fc'
          }}
        />
      </div>

      {/* Hula Hoop Artist */}
      <div
        className="pointer-events-none"
        style={getCharacterStyle()}
      >
        <svg
          width="100"
          height="160"
          viewBox="0 0 100 160"
          className="drop-shadow-2xl"
        >
          {/* Hula Hoop Artist with proper proportions */}
          <g fill="#1a1a1a">
            {/* Head */}
            <circle cx="50" cy="25" r="10" />
            
            {/* Hair - flowing and dynamic */}
            <path d="M40 22 Q50 12 60 22 Q55 15 50 15 Q45 15 40 22" />
            
            {/* Neck */}
            <rect x="47" y="35" width="6" height="8" />
            
            {/* Torso - athletic build */}
            <ellipse cx="50" cy="55" rx="12" ry="18" />
            
            {/* Arms - positioned based on current trick */}
            <ellipse 
              cx="35" 
              cy="50" 
              rx="4" 
              ry="18" 
              transform={`rotate(${armPosition} 35 50)`}
            />
            <ellipse 
              cx="65" 
              cy="50" 
              rx="4" 
              ry="18" 
              transform={`rotate(${-armPosition} 65 50)`}
            />
            
            {/* Hands */}
            <circle cx="35" cy="35" r="3" />
            <circle cx="65" cy="35" r="3" />
            
            {/* Waist - where the hoop goes */}
            <ellipse cx="50" cy="70" rx="10" ry="6" />
            
            {/* Hips */}
            <ellipse cx="50" cy="80" rx="14" ry="8" />
            
            {/* Legs - athletic and proportional */}
            <ellipse 
              cx="42" 
              cy="100" 
              rx="5" 
              ry="25" 
              transform={animationPhase === 'legHoop' ? `rotate(${Math.sin(performance.now() * 0.005) * 10} 42 100)` : 'rotate(0 42 100)'}
            />
            <ellipse 
              cx="58" 
              cy="100" 
              rx="5" 
              ry="25" 
              transform={animationPhase === 'legHoop' ? `rotate(${-Math.sin(performance.now() * 0.005) * 10} 58 100)` : 'rotate(0 58 100)'}
            />
            
            {/* Feet */}
            <ellipse cx="40" cy="125" rx="7" ry="4" />
            <ellipse cx="60" cy="125" rx="7" ry="4" />
          </g>
          
          {/* Sparkles for finale */}
          {animationPhase === 'finale' && (
            <g fill="#ff6b6b" opacity="0.8">
              <circle cx="20" cy="30" r="2">
                <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" />
              </circle>
              <circle cx="80" cy="40" r="1.5">
                <animate attributeName="opacity" values="0;1;0" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="15" cy="60" r="1">
                <animate attributeName="opacity" values="0;1;0" dur="0.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="85" cy="70" r="2.5">
                <animate attributeName="opacity" values="0;1;0" dur="1.2s" repeatCount="indefinite" />
              </circle>
            </g>
          )}
        </svg>
      </div>

      {/* Trick Label */}
      {isVisible && (
        <div 
          className="fixed top-20 left-1/2 transform -translate-x-1/2 pointer-events-none z-50"
          style={{ opacity: isVisible ? 1 : 0 }}
        >
          <div className="bg-black/80 text-white px-4 py-2 rounded-full text-sm font-medium">
            {animationPhase === 'basicHoop' && 'Basic Hooping'}
            {animationPhase === 'waistHoop' && 'Waist Tricks'}
            {animationPhase === 'armHoop' && 'Arm Hooping'}
            {animationPhase === 'legHoop' && 'Leg Tricks'}
            {animationPhase === 'finale' && 'Finale! 🎪'}
          </div>
        </div>
      )}
    </>
  );
};
