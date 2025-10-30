import React from 'react';

const Atom: React.FC<{className?: string}> = ({ className }) => {
    return (
        <div className={`atom ${className}`}>
            <div className="atom-nucleus"></div>
            <div className="atom-ring">
                <div className="atom-electron" style={{ animationDuration: '4s' }}></div>
            </div>
            <div className="atom-ring">
                 <div className="atom-electron" style={{ animationDuration: '3s', transformOrigin: '100px 0', left: '50%', top: '0' }}></div>
            </div>
            <div className="atom-ring">
                 <div className="atom-electron" style={{ animationDuration: '5s', transformOrigin: '0 100px' }}></div>
            </div>
        </div>
    );
};

export default Atom;
