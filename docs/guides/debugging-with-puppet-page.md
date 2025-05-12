# Guide 001 - Debugging with Puppet-Page CLI Tool

A quick guide to debug your application using puppet-page.

## Steps

1. Close any existing processes to avoid port conflicts.

2. Run your project in watch mode:

   ```bash
   fnode watch
   ```

   and get url from terminal output.

3. Start puppet-page:

   ```bash
   puppet-page --url <url> --port <free-port>
   ```

4. Interact with your application via API:

   ```bash
   # Click an element
   curl -X POST http://localhost:<port>/api/click/<element-id>

   # Input text
   curl -X POST http://localhost:<port>/api/input/<element-id> \
     -H "Content-Type: application/json" \
     -d '{"text": "some text"}'
   ```

## Need More Details?

Run `puppet-page --docs` for complete documentation.
