import { useEffect, useRef, useState } from 'react';
import { useHandTracking } from '../hooks/useHandTracking';

export function Camera() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [cameraFailed, setCameraFailed] = useState<boolean>(false);
    const [cameraOn, setCameraOn] = useState<boolean>(false);
    const { hands, ready, failed } = useHandTracking(videoRef);

    useEffect(() => {
        let stream: MediaStream | null = null;
        let stopped = false;

        async function startCamera() {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: true });
                // The component may have unmounted while waiting for permission
                if (stopped) {
                    stream.getTracks().forEach((track) => track.stop());
                    return;
                }
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                setCameraOn(true);
            } catch {
                setCameraFailed(true);
            }
        }

        startCamera();

        // Cleanup when the component unmounts:
        // stop the webcam so the light turns off
        return () => {
            stopped = true;
            stream?.getTracks().forEach((track) => track.stop());
        };
    }, []);

    if (cameraFailed || failed) {
        return <p>We need access to your camera to practise signs.</p>;
    }

    const loading = !cameraOn || !ready;

    return (
        <>
            {loading && <p>Starting camera…</p>}
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ display: loading ? 'none' : 'block' }}
            />
            {!loading && <p><b>Hands detected:</b> {hands.length}</p>}
        </>
    );
}
