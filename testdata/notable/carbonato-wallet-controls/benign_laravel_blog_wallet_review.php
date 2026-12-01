<?php
namespace App\Http\Controllers;
class GuideController extends Controller {
    public function show($slug) {
        $wallets = ['imToken', 'TokenPocket', 'Bitpie', 'TrustWallet'];
        if (!in_array($slug, $wallets)) {
            abort(404);
        }
        return view('guide', ['name' => $slug]);
    }
}
