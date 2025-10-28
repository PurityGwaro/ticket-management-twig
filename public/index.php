<?php

require_once __DIR__ . '/../vendor/autoload.php';

// Initialize Twig
$loader = new \Twig\Loader\FilesystemLoader(__DIR__ . '/../templates');
$twig = new \Twig\Environment($loader, [
    'cache' => false, // Disable cache for development
    'debug' => true,
]);

// Simple routing
$request_uri = $_SERVER['REQUEST_URI'];
$path = parse_url($request_uri, PHP_URL_PATH);

// Remove trailing slash
$path = rtrim($path, '/');
if ($path === '') {
    $path = '/';
}

switch ($path) {
    case '/':
        echo $twig->render('pages/landing.html.twig');
        break;
    
    case '/auth':
        echo $twig->render('pages/auth.html.twig');
        break;
    
    case '/dashboard':
        echo $twig->render('pages/dashboard.html.twig');
        break;
    
    case '/tickets':
        echo $twig->render('pages/tickets.html.twig');
        break;
    
    case '/tickets/new':
        echo $twig->render('pages/new-ticket.html.twig');
        break;
    
    case (preg_match('/^\/ticket\/(.+)$/', $path, $matches) ? true : false):
        // Ticket detail page - pass ticket ID as query parameter
        $ticketId = $matches[1];
        $_GET['id'] = $ticketId;
        echo $twig->render('pages/ticket-detail.html.twig');
        break;
    
    default:
        http_response_code(404);
        echo '<h1>404 - Page Not Found</h1>';
        echo '<p>The page you are looking for does not exist.</p>';
        echo '<a href="/">Go to Home</a>';
        break;
}
