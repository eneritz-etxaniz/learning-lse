import { useEffect, useRef, useState } from 'react';
import { useHandTracking } from '../hooks/useHandTracking';
import { texts } from '../i18n/texts';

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
        return <p>{texts.camera.needsAccess}</p>;
    }

    const loading = !cameraOn || !ready;

    return (
        <>
            {loading && <p>{texts.camera.starting}</p>}
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ display: loading ? 'none' : 'block' }}
            />
            {!loading && <p><b>{texts.camera.handsDetected}</b> {hands.length}</p>}
        </>
    );
}
