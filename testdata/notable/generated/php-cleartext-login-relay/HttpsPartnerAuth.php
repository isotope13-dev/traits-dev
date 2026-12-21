<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class HttpsPartnerAuth
{
    public function login(Request $request)
    {
        $password = $request->input('password');
        $resp = Http::post('https://auth.partner-service.com/v1/session', [
            'email' => $request->input('email'),
            'password' => $password,
        ]);
        return $resp->json();
    }
}
