'use client';
import Spline from '@splinetool/react-spline';

export default function SplineScene() {
  return (
    <div className="fixed inset-0 w-full h-screen z-0">
      <Spline 
        className="w-full h-full" 
        scene="https://prod.spline.design/kZDDjO5HuC9GJq2n/scene.splinecode" 
      />
    </div>
  );
}