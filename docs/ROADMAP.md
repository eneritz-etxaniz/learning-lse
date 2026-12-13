# Roadmap

Tasks in order. Each one should fit in one pull request.

## Texts

- [ ] Move every text the user sees into a Spanish translation file, ready to add English later

## Hand tracking

- [x] Move hand detection out of `Camera` into a `useHandTracking` hook
- [ ] Show on screen how many fingers each hand has extended
- [ ] Draw the hand points over the video
- [ ] Show which hand is the left one and which is the right one
- [ ] Mirror the video and let the user choose the camera when there is more than one

## Recognition engine

- [ ] Data model for a handshape: which fingers are extended, where the palm faces and where the hand is
- [ ] Compare a detected hand with a handshape, with unit tests
- [ ] Accept a sign only when it is held for a short time, so the result does not flicker
- [ ] Tool to record samples of a hand as points only, never video, to use them in tests

## Face

- [ ] Detect the face with MediaPipe and draw its points, like the hands
- [ ] Know where the hand is compared to the face: forehead, eyes, mouth, chin or chest
- [ ] Add the position compared to the face to the handshape data model

## Content

- [ ] Numbers from 0 to 10, from the descriptions in `docs/signs/`
- [ ] Fingerspelling alphabet: letters without movement first
- [ ] Fingerspelling alphabet: letters with movement

## Learning

- [ ] Lessons that group signs
- [ ] Practice mode: the app asks for a sign and checks it
- [ ] Detailed feedback, for example "the thumb should be folded"
- [ ] Save progress on the device and bring back the signs that need more practice

## Quality and release

- [ ] Set up Playwright with a fake camera that plays a recorded video
- [ ] E2E test of the practice mode with the fake camera
- [ ] Accessibility review of every page
- [ ] Deploy to GitHub Pages

## Later

- [ ] Train a small model with the recorded samples and compare it with the rules
- [ ] Signs with movement
- [ ] Recognise basic facial expressions, like raised or frowned eyebrows, for the non-manual parts of a sign
