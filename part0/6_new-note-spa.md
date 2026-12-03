```mermaid
sequenceDiagram
    participant browser
    participant server

    Note right of browser: The user writes something into the text field and clicks save

    Note right of browser: The spa.js event handler calls e.preventDefault,<br> which stops the default form submit.<br> The note is added to the list notes.push() and the notes with <br> are re-rendered on the page with redrawNotes()

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa<br> content-type: application/json<br> body: {"content": "...", "date": "..."}
    activate server
    server-->>browser: 201 Created
    deactivate server

    Note right of browser: The browser stays on the same page.<br> No redirect and no further HTTP requests.
```