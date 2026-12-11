import { useEffect, useState, type RefObject } from 'react';
import type { HandLandmarker } from '@mediapipe/tasks-vision';
import { createHandLandmarker } from '../services/handDetector';
import type { Point } from '../domain/fingers/fingers';

export type HandTracking = {
    // One list of 21 points for each hand found in the current frame
    hands: Point[][];
    // True once the model has loaded and detection is running
    ready: boolean;
    // True if the model could not be loaded
    failed: boolean;
};

// Finds the hands in a video, frame by frame
export function useHandTracking(videoRef: RefObject<HTMLVideoElement | null>): HandTracking {
    const [hands, setHands] = useState<Point[][]>([]);
    const [ready, setReady] = useState<boolean>(false);
    const [failed, setFailed] = useState<boolean>(false);

    useEffect(() => {
        let handLandmarker: HandLandmarker | null = null;
        let animationId = 0;
        let stopped = false;

        async function start() {
            try {
                handLandmarker = await createHandLandmarker();
            } catch {
                setFailed(true);
                return;
            }

            // The component may have unmounted while the model was loading
            if (stopped) {
                handLandmarker.close();
                return;
            }

            setReady(true);
            detectHands();
        }

        // Analyses each frame of the video, again and again
        function detectHands() {
            const video = videoRef.current;

            // Only if the video already has an image to analyse
            if (video && handLandmarker && video.readyState >= 2) {
                const result = handLandmarker.detectForVideo(video, performance.now());
                setHands(result.landmarks);
            }

            // Ask the browser to call detectHands again on the next frame
            animationId = requestAnimationFrame(detectHands);
        }

        start();

        // Cleanup when the component unmounts
        return () => {
            stopped = true;
            cancelAnimationFrame(animationId); // stop the loop
            handLandmarker?.close(); // free the model
        };
    }, [videoRef]);

    return { hands, ready, failed };
}
