import React from 'react';

const DataSphere: React.FC = () => {
    const particleCount = 10;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
        const rotationY = Math.random() * 360;
        const rotationX = Math.random() * 360;
        const animationDuration = 4 + Math.random() * 4;
        const animationDelay = Math.random() * -6;

        particles.push(
            <div
                key={i}
                className="sphere-particle"
                style={{
                    transform: `rotateY(${rotationY}deg) rotateX(${rotationX}deg) translateX(125px)`,
                    animationDuration: `${animationDuration}s`,
                    animationDelay: `${animationDelay}s`,
                }}
            ></div>
        );
    }

    return (
        <div className="scene">
            <div className="data-sphere">
                <div className="sphere-ring"></div>
                <div className="sphere-ring"></div>
                <div className="sphere-ring"></div>
                <div className="sphere-ring"></div>
                {particles}
            </div>
        </div>
    );
};

export default DataSphere;
