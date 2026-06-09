<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <!-- <link rel="icon" type="image/png" href="YOUR LOGO" /> -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>chatbot-ui</title>
    @viteReactRefresh
        @routes
        @vite('resources/js/app.jsx')
        @inertiaHead
  </head>
  <body>
    <div id="root">
       @inertia
    </div>
  </body>
</html>
