import React from 'react';

const AuthAnimation: React.FC = () => {
  return (
    <div className="scene w-[300px] h-[300px]">
        <div className="auth-shape">
            <div className="auth-ring"></div>
            <div className="auth-ring"></div>
            <div className="auth-ring"></div>
            <div className="auth-ring"></div>
            <div className="auth-sphere"></div>
        </div>
    </div>
  );
};

export default AuthAnimation;
