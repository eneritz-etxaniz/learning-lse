// Spanish texts, the default language of the app
export const es = {
    app: {
        title: 'Aprende LSE',
        subtitle: 'Una plataforma para aprender lengua de signos española',
    },
    camera: {
        needsAccess: 'Necesitamos acceso a tu cámara para practicar los signos.',
        starting: 'Encendiendo la cámara…',
        handsDetected: 'Manos detectadas:',
    },
};

// Shape every translation file must follow, so English can be added later
export type Texts = typeof es;
