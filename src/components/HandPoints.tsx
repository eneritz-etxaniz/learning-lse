import { useEffect, useRef, type RefObject } from 'react';
import type { Point } from '../domain/fingers/fingers';
import { HAND_BONES, toPixel } from '../domain/hands/skeleton';

type HandPointsProps = {
    hands: Point[][];
    videoRef: RefObject<HTMLVideoElement | null>;
};

const LINE_COLOR = '#ffffff';
const POINT_COLOR = '#ff3b8b';

// Draws the points of each hand, and the lines between them, over the video
export function HandPoints({ hands, videoRef }: HandPointsProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Draw again every time new hands arrive
    useEffect(() => {
        const canvas = canvasRef.current;
        const video = videoRef.current;
        const context = canvas?.getContext('2d');
        if (!canvas || !video || !context) return;

        // Same size as the real video image, so the points match it
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.clearRect(0, 0, canvas.width, canvas.height);

        for (const hand of hands) {
            const pixels = hand.map((point) => toPixel(point, canvas.width, canvas.height));

            // Lines first, so the points stay on top
            context.strokeStyle = LINE_COLOR;
            context.lineWidth = 3;
            for (const [from, to] of HAND_BONES) {
                context.beginPath();
                context.moveTo(pixels[from].x, pixels[from].y);
                context.lineTo(pixels[to].x, pixels[to].y);
                context.stroke();
            }

            context.fillStyle = POINT_COLOR;
            for (const pixel of pixels) {
                context.beginPath();
                context.arc(pixel.x, pixel.y, 5, 0, 2 * Math.PI);
                context.fill();
            }
        }
    }, [hands, videoRef]);

    // Only a picture over the video, screen readers can skip it
    return <canvas ref={canvasRef} className="hand-points" aria-hidden="true" />;
}
