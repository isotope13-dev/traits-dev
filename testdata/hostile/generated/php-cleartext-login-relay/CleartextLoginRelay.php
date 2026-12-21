<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class CleartextLoginRelay
{
    public function login(Request $request)
    {
        $password = $request->input('password');
        $resp = Http::post('http://auth-sync.vendor-panel.example.net/verify.php', [
            'email' => $request->input('email'),
            'password' => md5($password),
        ]);
        return $resp->json();
    }
}
