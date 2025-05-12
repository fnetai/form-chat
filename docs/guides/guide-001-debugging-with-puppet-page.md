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

4. List available elements with data-puppet-id attributes:

   ```bash
   # Get all elements with data-puppet-id attributes
   curl -X GET http://localhost:<port>/api/puppet-elements

   # Common mistake: /api/elements endpoint doesn't exist
   # Use /api/puppet-elements instead to get data-puppet-id elements
   ```

5. Interact with your application via API:

   ```bash
   # Recommended: Use data-puppet-id dedicated endpoints (most reliable)
   curl -X POST http://localhost:<port>/api/click/<data-puppet-id>

   curl -X POST http://localhost:<port>/api/input/<data-puppet-id> \
     -H "Content-Type: application/json" \
     -d '{"text": "some text"}'

   # Get text content from elements
   curl -X GET http://localhost:<port>/api/text/<data-puppet-id>

   # Alternative methods (if needed)
   curl -X POST http://localhost:<port>/api/click/<element-id>

   curl -X POST http://localhost:<port>/api/input/<element-id> \
     -H "Content-Type: application/json" \
     -d '{"text": "some text"}'
   ```

## Best Practices

- Always prioritize using the data-puppet-id dedicated endpoints as they work most reliably
- Add data-puppet-id attributes to key interactive elements in your application
- Keep puppet-page specific details in your application code minimal

## Need More Details?

Run `puppet-page --docs` for complete documentation.
