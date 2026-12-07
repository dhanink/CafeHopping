<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Ngopi Yok! ☕ — Cafe Hopping Pekanbaru & Riau')</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/app.css') }}">
</head>
<body>
    @include('partials.navbar')

    @yield('content')

    @include('partials.footer')
    @include('partials.modal')

    <div class="toast" id="toast">Mantap! 🎉</div>

    <script>
        window.CAFES = @json($cafes ?? []);
    </script>
    <script src="{{ asset('js/app.js') }}"></script>
</body>
</html>
