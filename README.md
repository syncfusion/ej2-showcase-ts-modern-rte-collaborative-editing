# Real-Time Collaboration with RichTextEditorUI in TypeScript

A focused TypeScript sample that demonstrates real-time collaboration in Syncfusion EJ2 RichTextEditorUI using Yjs. Supports concurrent multi-user editing, live remote cursor tracking, user presence, and rich formatting with conflict-free merging.

The editor toolbar also has these collaborative features:

- **Collaboration**: the people in the room show as avatars above the toolbar, and their cursors show in the document.
- **Comments**: select text and choose **Add Comment**, or open every thread with **View Comments**. Threads are stored in the shared Yjs document, so everyone in the room sees them.
- **Track Changes**: turn on **Track Changes** to record edits with their author, then accept or reject them from the changes panel.
- **Version History**: open **Version History** to save, compare and restore versions. Versions are saved automatically after a pause in typing and are kept in the browser's IndexedDB for each room.

## Installation

To install the application dependencies, use the following command:

```sh
npm install
```

## Build the application

To Build the application, use the below command,

```sh
npm run build
```

## Run the application

To run the sample in the browser with live reload, use the following command:

```sh
npm run start
```

Check all the showcase samples from <a href="https://ej2.syncfusion.com/home/index.html" target="_blank">here</a>.