<?php

use App\Http\Middleware\EnforceSessionLifetime;
use App\Http\Middleware\EnsureDeveloperPortalAccess;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\SetLocale;
use App\Support\ErrorPage;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Sentry\Laravel\Integration;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    // Private channel authorisation (POST /broadcasting/auth). Signed-in users
    // only, and throttled: Echo asks once per channel per (re)connect.
    ->withBroadcasting(
        __DIR__.'/../routes/channels.php',
        ['middleware' => ['web', 'auth', 'throttle:120,1']],
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // The language cookie is written by the browser, so it is not encrypted.
        $middleware->encryptCookies(except: ['locale']);

        $middleware->web(append: [
            SetLocale::class,
            EnforceSessionLifetime::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);

        $middleware->alias([
            'developer-portal' => EnsureDeveloperPortalAccess::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // Attachment uploads, the import/export endpoints (fetched by the Import & Export tab), the command palette search, the Development view's data and the WebSocket
        // channel authorisation are the web routes answered with JSON rather
        // than an Inertia redirect (the Tiptap paste/drop handler needs the
        // stored URL back, the palette is a global overlay, Echo wants a status
        // code instead of a login page), so their failures - validation, a
        // policy denial, a moderation rejection, a guest - have to come back
        // as JSON too.
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*')
                || $request->is('projects/*/attachments')
                || $request->is('command-palette/*')
                || $request->is('import/*')
                || $request->is('export/*')
                || $request->is('projects/*/development/*')
                || $request->is('settings/dev-portal/containers/*')
                || $request->is('broadcasting/auth'),
        );

        // Inertia's client shows a full-page reload of Laravel's own 403 HTML
        // whenever a request it made gets a non-Inertia error response back.
        // For requests actually coming from the app (identified by the
        // X-Inertia header Inertia's client sets on every visit), redirect
        // back with a flash error instead — AlertContext on the frontend
        // already surfaces `flash.error` as a toast, the same way it does
        // for validation failures.
        //
        // A policy denial throws Illuminate\Auth\Access\AuthorizationException,
        // but the handler's prepareException() step (which runs before render
        // callbacks are consulted) converts that into this Symfony exception
        // before we ever see it, carrying the original message along.
        $exceptions->render(function (AccessDeniedHttpException $e, Request $request) {
            if (! $request->hasHeader('X-Inertia')) {
                return null;
            }

            return redirect()->back()->with(
                'error',
                $e->getMessage() ?: 'This action is unauthorized.',
            );
        });

        // 403, 404, 500 and 503 (a policy denial, an unknown URL or a model
        // route binding could not find, a crash, maintenance mode) show the
        // React error page instead of Laravel's plain HTML one. JSON answers
        // keep their JSON, and a 500 keeps the debug page while APP_DEBUG is on.
        $exceptions->respond(
            fn (SymfonyResponse $response, Throwable $e, Request $request) => ErrorPage::render($request, $response) ?? $response,
        );

        Integration::handles($exceptions);
    })->create();
