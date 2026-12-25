# POV Creator Toolkit

Plan a first-person video from hook to final shot. This offline browser app helps solo creators turn a rough idea into a timed storyboard and a production script.

## Start here

Extract the ZIP. Open index.html in Chrome, Edge or Firefox. No installation, account, API key or internet connection is needed.

1. Explore the sample London story or choose New. Enter a topic and select a suggested title or type your own.
2. Add and reorder scenes. Write the words you will speak under Narration and describe the shot separately.
3. Set a speaking speed from 60 to 300 words per minute. Times are cumulative estimates based on whitespace-separated words. Allow extra time for pauses.
4. Choose a frame and visual style. Copy each prompt into your preferred image tool. Titles, thumbnail concepts and prompts use local templates. The app does not generate images or audio.
5. Save plan downloads an editable JSON backup. Open plan restores it. Export script produces a text file for recording and editing.

One draft is cached locally when browser storage permits. Local file storage varies by browser. Save a plan before switching projects, moving the HTML file or clearing browser data. Keep private drafts out of public repositories.

## Publish on GitHub

Visit https://github.com/new and create an empty public repository named pov-creator-toolkit. Skip the automatic README and license. Choose uploading an existing file. Drag index.html, README.md, LICENSE and test.cjs into the upload area together. Commit the files to the default branch. Check that index.html appears at the top level. Do not upload the ZIP itself.

## Development and contributions

All markup, styles and JavaScript live in index.html. Edit it with a text editor and reload the browser. Run node --test test.cjs with Node.js 20 or newer. No npm install is required.

To report a bug, include the browser, steps, expected result and observed result. For a change, fork the project, use a separate branch, run the tests and open a pull request with a short explanation. For UI changes, check a narrow screen and verify the save/open workflow.

## License

MIT. See LICENSE.
