# expo-blur background repro

1. `npm install`, then `npx expo start --ios`.
2. the screen shows text under a `BlurView` with `intensity={10}`: the text is readable.
3. go to the home screen, wait 2 seconds, open the app again.
4. the text is hidden: the blur is at full intensity. expected: the same blur as in step 2.
